import streamlit as st
import requests
import time

# Configuration
API_BASE_URL = "http://127.0.0.1:8000"

# Page Config
st.set_page_config(
    page_title="Intelligent Course Recommendation Platform",
    page_icon="🧠",
    layout="wide",
    initial_sidebar_state="collapsed",
)
st.markdown("""
<style>
    @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@300;400;500;600;700&display=swap');

    :root {
        --background: #0a0a0f;
        --foreground: #f0f0f5;
        --electric-blue: #00d4ff;
        --purple: #a855f7;
        --neon-green: #22c55e;
        --glass: rgba(15, 15, 25, 0.7);
        --glass-border: rgba(255, 255, 255, 0.08);
    }

    [data-testid="stAppViewContainer"] {
        background: linear-gradient(135deg, #0a0a0f 0%, #1a0a2e 50%, #0a0a0f 100%);
        color: var(--foreground);
    }

    [data-testid="stHeader"] {
        background: rgba(0,0,0,0);
    }

    .stApp {
        font-family: 'Rajdhani', sans-serif;
    }

    h1, h2, h3 {
        font-family: 'Orbitron', sans-serif !important;
        text-transform: uppercase;
        letter-spacing: 3px;
    }

    /* AUTH PAGE SPECIFIC STYLES */
    
    /* Auth Title */
    h1 {
        font-size: 2.5rem !important;
        font-weight: 900 !important;
        background: linear-gradient(135deg, var(--electric-blue), var(--purple), var(--neon-green));
        -webkit-background-clip: text;
        background-clip: text;
        -webkit-text-fill-color: transparent;
        animation: glow 3s ease-in-out infinite;
        filter: drop-shadow(0 0 20px rgba(0, 212, 255, 0.3));
    }

    @keyframes glow {
        0%, 100% { filter: drop-shadow(0 0 20px rgba(0, 212, 255, 0.3)); }
        50% { filter: drop-shadow(0 0 30px rgba(168, 85, 247, 0.5)); }
    }

    /* Enhanced Glass Card for Auth */
    .glass-card {
        background: linear-gradient(135deg, rgba(15, 15, 25, 0.85), rgba(30, 15, 45, 0.75));
        backdrop-filter: blur(20px) saturate(180%);
        border: 2px solid transparent;
        border-image: linear-gradient(135deg, var(--electric-blue), var(--purple), var(--neon-green)) 1;
        border-radius: 1.5rem;
        padding: 3rem;
        margin-bottom: 2rem;
        box-shadow: 
            0 8px 32px 0 rgba(0, 0, 0, 0.9),
            inset 0 1px 1px rgba(255, 255, 255, 0.1),
            0 0 60px rgba(168, 85, 247, 0.15);
        position: relative;
        overflow: hidden;
    }

    .glass-card::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(0, 212, 255, 0.1), transparent);
        animation: shimmer 3s infinite;
    }

    @keyframes shimmer {
        0% { left: -100%; }
        100% { left: 100%; }
    }

    .glass-card h3 {
        color: var(--electric-blue);
        font-size: 1.3rem;
        letter-spacing: 2px;
        margin-bottom: 2rem;
        text-shadow: 0 0 15px rgba(0, 212, 255, 0.4);
    }

    /* Enhanced Input Fields for Auth */
    .stTextInput > div > div > input {
        background: linear-gradient(135deg, rgba(10, 10, 20, 0.9), rgba(20, 10, 30, 0.8)) !important;
        border: 2px solid rgba(0, 212, 255, 0.3) !important;
        color: #fff !important;
        border-radius: 12px !important;
        padding: 1rem !important;
        font-size: 1rem !important;
        transition: all 0.3s ease !important;
        box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.4);
    }
    
    .stTextInput > div > div > input:focus {
        border-color: var(--electric-blue) !important;
        box-shadow: 
            0 0 20px rgba(0, 212, 255, 0.4),
            inset 0 2px 8px rgba(0, 0, 0, 0.4) !important;
        background: linear-gradient(135deg, rgba(15, 15, 25, 0.95), rgba(25, 15, 35, 0.9)) !important;
    }
    
    .stTextInput > div > div > input::placeholder {
        color: rgba(255, 255, 255, 0.3) !important;
    }
    
    .stTextInput label {
        color: var(--electric-blue) !important;
        font-family: 'Rajdhani', sans-serif !important;
        font-size: 0.85rem !important;
        font-weight: 600 !important;
        letter-spacing: 2px !important;
        text-transform: uppercase !important;
        margin-bottom: 0.5rem !important;
    }

    /* Enhanced Auth Buttons */
    div[data-testid="stFormSubmitButton"] > button {
        background: linear-gradient(135deg, var(--electric-blue), var(--purple)) !important;
        color: white !important;
        border: none !important;
        font-weight: 700 !important;
        text-transform: uppercase !important;
        letter-spacing: 2px !important;
        padding: 1rem 2rem !important;
        border-radius: 12px !important;
        transition: all 0.4s ease !important;
        width: 100%;
        font-size: 1.1rem !important;
        box-shadow: 0 4px 20px rgba(0, 212, 255, 0.3);
        position: relative;
        overflow: hidden;
    }

    div[data-testid="stFormSubmitButton"] > button::before {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        width: 0;
        height: 0;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.2);
        transform: translate(-50%, -50%);
        transition: width 0.6s, height 0.6s;
    }

    div[data-testid="stFormSubmitButton"] > button:hover::before {
        width: 300px;
        height: 300px;
    }

    div[data-testid="stFormSubmitButton"] > button:hover {
        transform: translateY(-3px) !important;
        box-shadow: 0 8px 30px rgba(0, 212, 255, 0.6) !important;
        background: linear-gradient(135deg, var(--purple), var(--neon-green)) !important;
    }

    /* Secondary Buttons (Switch between Login/Register) */
    .stButton > button {
        background: transparent !important;
        color: var(--electric-blue) !important;
        border: 2px solid var(--electric-blue) !important;
        font-weight: 600 !important;
        text-transform: uppercase !important;
        letter-spacing: 1.5px !important;
        padding: 0.75rem 2rem !important;
        border-radius: 10px !important;
        transition: all 0.3s ease !important;
        width: 100%;
    }

    .stButton > button:hover {
        background: var(--electric-blue) !important;
        color: #0a0a0f !important;
        transform: translateY(-2px) !important;
        box-shadow: 0 5px 20px rgba(0, 212, 255, 0.4) !important;
    }

    /* Auth Page Messages */
    .stSuccess, .stError, .stWarning, .stInfo {
        background: rgba(15, 15, 25, 0.9) !important;
        border-radius: 10px !important;
        border-left: 4px solid !important;
        padding: 1rem !important;
        font-family: 'Rajdhani', sans-serif !important;
    }

    .stSuccess {
        border-left-color: var(--neon-green) !important;
        box-shadow: 0 0 15px rgba(34, 197, 94, 0.2);
    }

    .stError {
        border-left-color: #ef4444 !important;
        box-shadow: 0 0 15px rgba(239, 68, 68, 0.2);
    }

    .stWarning {
        border-left-color: #f59e0b !important;
        box-shadow: 0 0 15px rgba(245, 158, 11, 0.2);
    }

    .stInfo {
        border-left-color: var(--electric-blue) !important;
        box-shadow: 0 0 15px rgba(0, 212, 255, 0.2);
    }

    /* Auth Footer Text */
    p {
        font-family: 'Rajdhani', sans-serif;
        letter-spacing: 1px;
    }

    /* Spinner for Auth Loading */
    .stSpinner > div {
        border-top-color: var(--electric-blue) !important;
    }

</style>
""", unsafe_allow_html=True)

# Session State Initialization
if 'token' not in st.session_state:
    st.session_state.token = None
if 'user' not in st.session_state:
    st.session_state.user = None
if 'roadmap' not in st.session_state:
    st.session_state.roadmap = None
if 'view' not in st.session_state:
    st.session_state.view = 'hero'
if 'current_assessment' not in st.session_state:
    st.session_state.current_assessment = None
if 'current_course' not in st.session_state:
    st.session_state.current_course = None
if 'auth_mode' not in st.session_state:
    st.session_state.auth_mode = 'login' # login or register

# Helper functions
def api_request(method, endpoint, **kwargs):
    headers = kwargs.get("headers", {})
    if st.session_state.token:
        headers['Authorization'] = f"Bearer {st.session_state.token}"
    kwargs['headers'] = headers
    try:
        if method == "GET":
            return requests.get(f"{API_BASE_URL}{endpoint}", **kwargs)
        elif method == "POST":
            return requests.post(f"{API_BASE_URL}{endpoint}", **kwargs)
        elif method == "PUT":
            return requests.put(f"{API_BASE_URL}{endpoint}", **kwargs)
    except Exception as e:
        st.error(f"Network Error: {e}")
        return None

def login():
    st.markdown('<h1 class="title-text" style="text-align: center;">INTELLIGENT COURSE RECOMMENDATION PLATFORM</h1>', unsafe_allow_html=True)
    st.markdown('<p class="subtitle-text" style="text-align: center;">Your AI-powered pilot to mastering any skill</p>', unsafe_allow_html=True)
    
    c1, c2, c3 = st.columns([1, 2, 1])
    with c2:
        st.markdown('<div class="glass-card">', unsafe_allow_html=True)
        st.markdown('<h3 style="text-align: center; margin-bottom: 2rem;">IDENTITY VERIFICATION</h3>', unsafe_allow_html=True)
        with st.form("login_form"):
            email = st.text_input("EMAIL", placeholder="agent@hq.com")
            password = st.text_input("PASSWORD", type="password", placeholder="••••••••")
            st.markdown('<div style="margin-top: 2rem;"></div>', unsafe_allow_html=True)
            submitted = st.form_submit_button("AUTHENTICATE")
            
            if submitted:
                if not email or not password:
                    st.warning("Credentials required.")
                else:
                    with st.spinner("Verifying Credentials..."):
                        res = requests.post(f"{API_BASE_URL}/api/auth/login", data={"username": email, "password": password})
                        if res.status_code == 200:
                            data = res.json()
                            st.session_state.token = data['access_token']
                            
                            # Fetch user info
                            user_res = api_request("GET", "/api/auth/me")
                            if user_res and user_res.status_code == 200:
                                st.session_state.user = user_res.json()
                                st.success("Access Granted.")
                                st.rerun()
                        else:
                            st.error("Access Denied: Invalid Credentials")
        st.markdown('</div>', unsafe_allow_html=True)
        
        st.markdown('<p style="text-align: center; margin-top: 1rem; color: #888;">New Recruit?</p>', unsafe_allow_html=True)
        if st.button("Initialize New Profile", key="goto_register"):
            st.session_state.auth_mode = 'register'
            st.rerun()

def register():
    st.markdown('<h1 class="title-text" style="text-align: center;">INTELLIGENT COURSE RECOMMENDATION PLATFORM</h1>', unsafe_allow_html=True)
    st.markdown('<p class="subtitle-text" style="text-align: center;">Your AI-powered pilot to mastering any skill</p>', unsafe_allow_html=True)
    
    c1, c2, c3 = st.columns([1, 2, 1])
    with c2:
        st.markdown('<div class="glass-card">', unsafe_allow_html=True)
        st.markdown('<h3 style="text-align: center; margin-bottom: 2rem;">CREATE SECURE PROFILE</h3>', unsafe_allow_html=True)
        with st.form("register_form"):
            full_name = st.text_input("FULL NAME")
            email = st.text_input("EMAIL")
            password = st.text_input("PASSWORD", type="password")
            confirm_password = st.text_input("CONFIRM PASSWORD", type="password")
            st.markdown('<div style="margin-top: 2rem;"></div>', unsafe_allow_html=True)
            submitted = st.form_submit_button("REGISTER PROFILE")
            
            if submitted:
                if password != confirm_password:
                    st.error("Passwords do not match.")
                elif len(password) < 6:
                    st.error("Password too weak.")
                else:
                    with st.spinner("Creating Profile..."):
                        payload = {"full_name": full_name, "email": email, "password": password}
                        res = requests.post(f"{API_BASE_URL}/api/auth/register", json=payload)
                        if res.status_code == 200:
                            st.success("Profile Created. Proceeding to Login.")
                            st.session_state.auth_mode = 'login'
                            time.sleep(2)
                            st.rerun()
                        else:
                            st.error(f"Registration Failed: {res.text}")
        st.markdown('</div>', unsafe_allow_html=True)

        if st.button("Return to Login", key="goto_login"):
            st.session_state.auth_mode = 'login'
            st.rerun()

# ---------------- NAVIGATION LOGIC ----------------

if not st.session_state.token:
    if st.session_state.auth_mode == 'login':
        login()
    else:
        register()
else:
    # LOGGED IN AREA
    
    # Sidebar Info
    with st.sidebar:
        if st.session_state.user:
            st.markdown(f"### 👤 {st.session_state.user['full_name']}")
            st.caption(f"{st.session_state.user['email']}")
        
        st.markdown("---")
        if st.button("LOGOUT"):
            st.session_state.token = None
            st.session_state.user = None
            st.session_state.roadmap = None
            st.session_state.view = 'hero'
            st.rerun()
            
        if st.session_state.roadmap:
            st.markdown("---")
            if st.button("New Mission"):
                st.session_state.roadmap = None
                st.session_state.view = 'hero'
                st.rerun()

    # Determine Start State (Fetch Progress)
    if st.session_state.view == 'hero' and st.session_state.roadmap is None:
        # Try fetching existing progress
        res = api_request("GET", "/api/user/progress")
        if res and res.status_code == 200:
            data = res.json()
            if data['roadmap']:
                st.session_state.roadmap = data['roadmap']
                st.session_state.view = 'roadmap'
                st.rerun()

    # MAIN CONTENT
    if st.session_state.view == 'hero':
        st.markdown('<h1 class="title-text">INTELLIGENT COURSE RECOMMENDATION</h1>', unsafe_allow_html=True)
        st.markdown('<p class="subtitle-text">Your AI-powered pilot to mastering any skill</p>', unsafe_allow_html=True)
        
        col1, col2, col3 = st.columns([1, 2, 1])
        with col2:
            with st.container():
                goal = st.text_input("Enter your mission", placeholder="What is your learning mission?", label_visibility="collapsed", key="goal_input")
                if st.button("LAUNCH MISSION", use_container_width=True):
                    if goal:
                        with st.spinner("CALCULATING PATH..."):
                            try:
                                res = api_request("POST", "/roadmap", json={"goal": goal})
                                if res and res.status_code == 200:
                                    st.session_state.roadmap = res.json()
                                    st.session_state.view = 'roadmap'
                                    st.rerun()
                                elif res and res.status_code == 400:
                                    # Validation error - show friendly message
                                    error_data = res.json()
                                    st.info(error_data.get("detail", "Please enter a learning-related query."))
                                else:
                                    st.error(f"Error: {res.text if res else 'Unknown'}")
                            except Exception as e:
                                st.error(f"Connectivity Error: {e}")
                    else:
                        st.warning("Please specify a mission.")

    elif st.session_state.view == 'roadmap':
        # Debug/Safety Check
        if not st.session_state.roadmap or 'courses' not in st.session_state.roadmap:
            st.error("CRITICAL ERROR: Roadmap data is incomplete.")
            if st.button("Reset Mission"):
                st.session_state.roadmap = None
                st.session_state.view = 'hero'
                st.rerun()
            st.stop()

        st.markdown(f'<h1 style="text-align: center;">MISSION: {st.session_state.roadmap["topic"]}</h1>', unsafe_allow_html=True)
        st.markdown('<div style="margin-bottom: 4rem;"></div>', unsafe_allow_html=True)

        for i, course in enumerate(st.session_state.roadmap['courses']):
            is_locked = course.get('is_locked', False)
            is_completed = course.get('is_completed', False)
            
            cols = st.columns([1, 8])
            
            with cols[0]:
                st.markdown(f'<div class="timeline-node" style="background: {"#22c55e" if is_completed else "#888" if is_locked else "#00d4ff"}; box-shadow: 0 0 10px {"#22c55e" if is_completed else "#888" if is_locked else "#00d4ff"}"></div>', unsafe_allow_html=True)
                if i < len(st.session_state.roadmap['courses']) - 1:
                    st.markdown('<div style="width: 2px; height: 100px; background: #333; margin: auto;"></div>', unsafe_allow_html=True)
            
            with cols[1]:
                card_class = "locked-card" if is_locked else ""
                with st.container():
                    st.markdown(f"""
                    <div class="course-card {card_class}">
                        <p style="color: var(--electric-blue); font-weight: bold; font-size: 0.8rem;">PHASE {i+1}</p>
                        <h3 style="margin-top: 0;">{course['title']}</h3>
                        <p style="color: #aaa; margin-bottom: 1.5rem;">{course['description']}</p>
                    </div>
                    """, unsafe_allow_html=True)
                    
                    if not is_locked:
                        c1, c2 = st.columns(2)
                        with c1:
                            if st.button("Engage Intel", key=f"btn_view_{course['id']}"):
                                st.session_state.current_course = course
                                st.session_state.view = 'course_view'
                                st.rerun()
                        with c2:
                            if is_completed:
                                st.markdown("""
                                <div style="background: rgba(34, 197, 94, 0.2); border: 1px solid #22c55e; color: #22c55e; padding: 0.5rem 1rem; border-radius: 8px; text-align: center; font-weight: bold; letter-spacing: 1px;">
                                    ✅ MISSION ACCOMPLISHED
                                </div>
                                """, unsafe_allow_html=True)
                            else:
                                if st.button("Take Assessment", key=f"btn_test_{course['id']}"):
                                    with st.spinner("Gathering questions..."):
                                        res = api_request("GET", f"/course/{course['id']}/assessment")
                                        if res and res.status_code == 200:
                                            st.session_state.current_assessment = res.json()
                                            st.session_state.current_course = course
                                            st.session_state.view = 'assessment'
                                            st.rerun()
                    else:
                        st.markdown('<div style="background: rgba(255, 255, 255, 0.05); border: 1px dashed #444; color: #666; padding: 0.5rem 1rem; border-radius: 8px; text-align: center; font-style: italic;">🔒 SECURITY CLEARANCE REQUIRED</div>', unsafe_allow_html=True)

    elif st.session_state.view == 'course_view':
        course = st.session_state.current_course
        if st.button("← Back to Roadmap"):
            st.session_state.view = 'roadmap'
            st.rerun()
        
        st.markdown(f'<h2>{course["title"]}</h2>', unsafe_allow_html=True)
        
        col1, col2 = st.columns([2, 1])
        
        with col1:
            if course.get('youtube_url'):
                st.video(course['youtube_url'])
            else:
                st.info("No video intel available for this phase.")
                
        with col1:
            st.markdown(f'<p style="font-size: 1.2rem; color: #ccc; margin-top: 2rem;">{course["description"]}</p>', unsafe_allow_html=True)

        with col2:
            st.markdown('<div class="glass-card">', unsafe_allow_html=True)
            st.markdown("### MISSION OBJECTIVE")
            st.write("Ensure you absorb all data from the video before confirming mastery.")
            if not course.get('is_completed'):
                if st.button("Confirm Mastery", use_container_width=True):
                    with st.spinner("Preparing Evaluation..."):
                        res = api_request("GET", f"/course/{course['id']}/assessment")
                        if res and res.status_code == 200:
                            st.session_state.current_assessment = res.json()
                            st.session_state.view = 'assessment'
                            st.rerun()
            else:
                st.success("MISSION ACCOMPLISHED")
            st.markdown('</div>', unsafe_allow_html=True)

    elif st.session_state.view == 'assessment':
        assessment = st.session_state.current_assessment
        course = st.session_state.current_course
        
        st.markdown('<h1 style="text-align: center;">KNOWLEDGE CHECK</h1>', unsafe_allow_html=True)
        st.markdown(f'<p style="text-align: center; color: var(--purple);">EVALUATION FOR: {course["title"]}</p>', unsafe_allow_html=True)
        
        answers = {}
        with st.form("test_form"):
            for q in assessment['questions']:
                st.markdown(f"#### {q['text']}")
                answers[q['id']] = st.radio("Select option:", q['options'], key=f"q_{q['id']}")
                st.markdown("---")
            
            submitted = st.form_submit_button("SUBMIT INTEL")
        
        if submitted:
            correct_count = 0
            for q in assessment['questions']:
                if answers[q['id']] == q['correct_answer']:
                    correct_count += 1
            
            score = (correct_count / len(assessment['questions'])) * 100
            
            # Submit to backend
            res = api_request("POST", f"/course/{course['id']}/submit", json={"score": score})
            if res and res.status_code == 200:
                result = res.json()
                if result['passed']:
                    st.balloons()
                    st.success(f"PASSED! Score: {score}% - PATH DECRYPTED")
                    # Refresh Roadmap
                    res = api_request("GET", f"/roadmap/{st.session_state.roadmap['id']}")
                    if res and res.status_code == 200:
                        st.session_state.roadmap = res.json()
                    time.sleep(2)
                    st.session_state.view = 'roadmap'
                    st.rerun()
                else:
                    st.error(f"FAILURE. Score: {score}% - Mission requires re-engagement.")
                    if st.button("Retry Assessment"):
                        st.rerun()
            else:
                st.error("Failed to sync evaluation with HQ.")
        
        if st.button("Cancel Evaluation"):
            st.session_state.view = 'roadmap'
            st.rerun()
