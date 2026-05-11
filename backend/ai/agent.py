import os
from dotenv import load_dotenv
from langchain_groq import ChatGroq
from langchain_community.tools import YouTubeSearchTool
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import JsonOutputParser
from backend.models.roadmap import Roadmap
from backend.models.assessment import Assessment

load_dotenv()

class RoadmapAgent:
    def __init__(self):
        self.llm = ChatGroq(
            temperature=0.7,
            model_name="llama-3.3-70b-versatile",
            groq_api_key=os.getenv("GROQ_API_KEY")
        )
        self.yt_tool = YouTubeSearchTool()
        self.roadmap_parser = JsonOutputParser(pydantic_object=Roadmap)
        self.assessment_parser = JsonOutputParser(pydantic_object=Assessment)

    def validate_query(self, user_input: str) -> dict:
        """
        Validates if the user input is course/learning-related.
        Returns: {"is_valid": bool, "message": str}
        """
        validation_prompt = ChatPromptTemplate.from_messages([
            ("system", "You are a query classifier. Determine if the user's input is requesting to learn something, "
                       "asking for courses, tutorials, or educational content. "
                       "Respond with ONLY 'YES' if it's learning-related, or 'NO' if it's casual conversation, greetings, or unrelated. "
                       "Examples:\n"
                       "- 'hello how are you' -> NO\n"
                       "- 'hi' -> NO\n"
                       "- 'what's up' -> NO\n"
                       "- 'learn python' -> YES\n"
                       "- 'I want to master web development' -> YES\n"
                       "- 'teach me data science' -> YES\n"
                       "- 'course on machine learning' -> YES"),
            ("user", "{input}")
        ])
        
        chain = validation_prompt | self.llm
        response = chain.invoke({"input": user_input})
        
        # Extract the response content
        result = response.content.strip().upper()
        
        if "YES" in result:
            return {"is_valid": True, "message": None}
        else:
            return {
                "is_valid": False, 
                "message": "I'm here to help you learn new skills! Please tell me what you'd like to learn or master. For example: 'I want to learn Python' or 'Teach me web development'."
            }

    def generate_roadmap(self, user_goal: str, source: str = "youtube"):
        prompt = ChatPromptTemplate.from_messages([
            ("system", "You are an expert learning consultant. Create a detailed, sequential learning roadmap for the given goal. "
                       "Break it down into 3-5 logical courses. Each course must have a clear title and description. "
                       f"Generate course recommendations optimized for {source.upper()} platform. "
                       "IMPORTANT: You must return a JSON object with this EXACT structure:\n"
                       "{{\n"
                       '  "topic": "the main topic",\n'
                       '  "target_role": "the target role or skill level",\n'
                       '  "difficulty": "beginner/intermediate/advanced",\n'
                       '  "steps": [\n'
                       '    {{\n'
                       '      "title": "Course Title",\n'
                       '      "description": "Course description",\n'
                       '      "order": 1\n'
                       '    }}\n'
                       "  ]\n"
                       "}}\n"
                       "Do NOT use keys like 'courses' or 'learning_roadmap'. Use 'steps' exactly as shown."),
            ("user", "Goal: {goal}")
        ])

        chain = prompt | self.llm | self.roadmap_parser
        
        try:
            roadmap_data = chain.invoke({
                "goal": user_goal,
                "format_instructions": self.roadmap_parser.get_format_instructions()
            })
            print(f"DEBUG: Generated roadmap data keys: {roadmap_data.keys()}")
        except Exception as e:
            print(f"ERROR: Failed to generate roadmap: {e}")
            raise
        
        # Normalize different possible key names to 'steps'
        if 'steps' not in roadmap_data:
            # Try to find the courses under different keys
            if 'courses' in roadmap_data:
                print("DEBUG: Found 'courses' key, converting to 'steps'")
                roadmap_data['steps'] = roadmap_data.pop('courses')
            elif 'learning_roadmap' in roadmap_data:
                print("DEBUG: Found 'learning_roadmap' key, converting to 'steps'")
                roadmap_data['steps'] = roadmap_data.pop('learning_roadmap')
            else:
                print(f"ERROR: No valid courses key in roadmap_data. Keys present: {roadmap_data.keys()}")
                raise ValueError(f"Invalid roadmap format - missing courses data. Got: {roadmap_data.keys()}")
        
        # Ensure each step has required fields and proper order
        for idx, step in enumerate(roadmap_data['steps']):
            if 'order' not in step:
                step['order'] = idx + 1
            if 'title' not in step:
                raise ValueError(f"Step {idx} missing 'title' field")
            if 'description' not in step:
                raise ValueError(f"Step {idx} missing 'description' field")
        
        # Ensure top-level fields exist
        if 'topic' not in roadmap_data:
            roadmap_data['topic'] = user_goal
        if 'target_role' not in roadmap_data:
            roadmap_data['target_role'] = "Learner"
        if 'difficulty' not in roadmap_data:
            roadmap_data['difficulty'] = "intermediate"
        
        print(f"DEBUG: Normalized roadmap with {len(roadmap_data['steps'])} steps")
        
        # Parallel enrichment with course links based on source
        from concurrent.futures import ThreadPoolExecutor
        
        def fetch_link(step):
            try:
                source_lower = source.lower()
                import re
                
                if source_lower == "youtube":
                    # Use YouTube search tool
                    search_query = f"{step['title']} full course"
                    try:
                        links_str = self.yt_tool.run(f"{search_query}, 1")
                        # The tool often returns a string representation of a list: "['/watch?v=...']"
                        # Or sometimes full URLs. Let's use regex to find any watch?v= or http part.
                        
                        if "http" in links_str:
                            url_match = re.search(r'(https?://[^\s\'"\]]+)', links_str)
                            if url_match:
                                step['youtube_url'] = url_match.group(1)
                            else:
                                step['youtube_url'] = f"https://www.youtube.com/results?search_query={step['title'].replace(' ', '+')}+full+course"
                        elif "watch?v=" in links_str:
                            video_id_match = re.search(r'watch\?v=([a-zA-Z0-9_-]+)', links_str)
                            if video_id_match:
                                step['youtube_url'] = f"https://www.youtube.com/watch?v={video_id_match.group(1)}"
                            else:
                                step['youtube_url'] = f"https://www.youtube.com/results?search_query={step['title'].replace(' ', '+')}+full+course"
                        else:
                            # Fallback to a search results page
                            step['youtube_url'] = f"https://www.youtube.com/results?search_query={step['title'].replace(' ', '+')}+full+course"
                    except Exception as e:
                        print(f"DEBUG: YouTube Tool error: {e}")
                        step['youtube_url'] = f"https://www.youtube.com/results?search_query={step['title'].replace(' ', '+')}+full+course"
                        
                elif source_lower == "udemy":
                    search_term = step['title'].replace(' ', '+')
                    step['youtube_url'] = f"https://www.udemy.com/courses/search/?q={search_term}"
                    
                elif source_lower == "coursera":
                    search_term = step['title'].replace(' ', '+')
                    step['youtube_url'] = f"https://www.coursera.org/search?query={search_term}"
                    
                elif source_lower == "edx":
                    search_term = step['title'].replace(' ', '+')
                    step['youtube_url'] = f"https://www.edx.org/search?q={search_term}"
                    
                elif source_lower == "freecodecamp":
                    search_term = step['title'].replace(' ', '+')
                    step['youtube_url'] = f"https://www.youtube.com/results?search_query=freecodecamp+{search_term}"
                    
                elif source_lower == "dataset":
                    import csv
                    import os
                    from pathlib import Path
                    
                    dataset_path = os.path.join(Path(__file__).resolve().parent.parent, 'dataset', 'Courses_dataset.csv')
                    best_match = None
                    max_score = -1
                    query_words = set(step['title'].lower().split())
                    
                    if os.path.exists(dataset_path):
                        with open(dataset_path, 'r', encoding='utf-8', errors='ignore') as f:
                            reader = csv.DictReader(f)
                            for row in reader:
                                title = row.get('course_title', '')
                                title_words = set(title.lower().split())
                                score = len(query_words.intersection(title_words))
                                if score > max_score and row.get('url'):
                                    max_score = score
                                    best_match = row
                    
                    if best_match and max_score > 0:
                        step['youtube_url'] = best_match['url']
                        step['title'] = best_match['course_title']
                    else:
                        # Fallback to YouTube if dataset match fails
                        search_term = step['title'].replace(' ', '+')
                        step['youtube_url'] = f"https://www.youtube.com/results?search_query={search_term}+full+course"
                else:
                    # Generic fallback
                    search_term = step['title'].replace(' ', '+')
                    step['youtube_url'] = f"https://www.youtube.com/results?search_query={search_term}"
                        
            except Exception as e:
                print(f"Error fetching link for {step['title']} from {source}: {e}")
                step['youtube_url'] = f"https://www.google.com/search?q={step['title'].replace(' ', '+')}+course"

        with ThreadPoolExecutor(max_workers=5) as executor:
            executor.map(fetch_link, roadmap_data['steps'])
        
        return roadmap_data

    def generate_assessment(self, course_title: str, course_description: str):
        print(f"DEBUG: Generating assessment for: {course_title}")
        prompt = ChatPromptTemplate.from_messages([
            ("system", "You are an expert examiner. Create a challenging multiple-choice quiz (5 questions) based on the course topic and description. "
                       "Each question must have 4 options and a clear explanation for the correct answer. "
                       "Provide the output in JSON format matching the schema provided.\n{format_instructions}"),
            ("user", "Course: {title}\nDescription: {description}")
        ])

        chain = prompt | self.llm | self.assessment_parser
        
        try:
            assessment_data = chain.invoke({
                "title": course_title,
                "description": course_description,
                "format_instructions": self.assessment_parser.get_format_instructions()
            })
            print(f"DEBUG: Assessment generated successfully with {len(assessment_data.get('questions', []))} questions")
            return assessment_data
        except Exception as e:
            print(f"ERROR: Failed to generate assessment: {e}")
            raise
