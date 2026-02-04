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

    def generate_roadmap(self, user_goal: str):
        prompt = ChatPromptTemplate.from_messages([
            ("system", "You are an expert learning consultant. Create a detailed, sequential learning roadmap for the given goal. "
                       "Break it down into 3-5 logical courses. Each course must have a clear title and description. "
                       "Provide the output in JSON format matching the schema provided.\n{format_instructions}"),
            ("user", "Goal: {goal}")
        ])

        chain = prompt | self.llm | self.roadmap_parser
        
        roadmap_data = chain.invoke({
            "goal": user_goal,
            "format_instructions": self.roadmap_parser.get_format_instructions()
        })
        
        # Parallel enrichment with YouTube links
        from concurrent.futures import ThreadPoolExecutor
        
        def fetch_link(step):
            try:
                search_query = f"{step['title']} full course"
                links = self.yt_tool.run(f"{search_query}, 1")
                if "http" in links:
                    step['youtube_url'] = links.strip("[]' ")
            except Exception as e:
                print(f"Error fetching YT link for {step['title']}: {e}")
                step['youtube_url'] = None

        with ThreadPoolExecutor(max_workers=5) as executor:
            executor.map(fetch_link, roadmap_data['steps'])
        
        return roadmap_data

    def generate_assessment(self, course_title: str, course_description: str):
        prompt = ChatPromptTemplate.from_messages([
            ("system", "You are an expert examiner. Create a challenging multiple-choice quiz (5 questions) based on the course topic and description. "
                       "Each question must have 4 options and a clear explanation for the correct answer. "
                       "Provide the output in JSON format matching the schema provided.\n{format_instructions}"),
            ("user", "Course: {title}\nDescription: {description}")
        ])

        chain = prompt | self.llm | self.assessment_parser
        
        assessment_data = chain.invoke({
            "title": course_title,
            "description": course_description,
            "format_instructions": self.assessment_parser.get_format_instructions()
        })
        
        return assessment_data
