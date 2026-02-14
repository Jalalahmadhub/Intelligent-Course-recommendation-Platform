import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            🎓 AI-Powered Learning Roadmaps
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Tell us what you want to learn, and our AI will create a personalized
            course roadmap just for you, complete with curated YouTube courses
            and assessments.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/register"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-50 transition shadow-lg"
            >
              Get Started Free
            </Link>
            <Link
              href="/login"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition"
            >
              Login
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="text-6xl mb-4">🎯</div>
              <h3 className="text-2xl font-bold mb-3 text-gray-800">
                1. Set Your Goal
              </h3>
              <p className="text-gray-600">
                Tell our AI what you want to learn - from Python to Machine
                Learning, Web Development to Data Science.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-6xl mb-4">🗺️</div>
              <h3 className="text-2xl font-bold mb-3 text-gray-800">
                2. Get Your Roadmap
              </h3>
              <p className="text-gray-600">
                Receive a personalized learning path with curated YouTube
                courses, structured step-by-step.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-6xl mb-4">📝</div>
              <h3 className="text-2xl font-bold mb-3 text-gray-800">
                3. Learn & Test
              </h3>
              <p className="text-gray-600">
                Complete each course, take AI-generated assessments, and unlock
                the next level in your journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Highlights */}
      <section className="py-20 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
            Why Choose Us?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-4xl mb-3">🤖</div>
              <h3 className="font-bold text-lg mb-2">AI-Powered</h3>
              <p className="text-gray-600 text-sm">
                Advanced AI creates personalized learning paths tailored to your
                goals
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-4xl mb-3">📺</div>
              <h3 className="font-bold text-lg mb-2">Curated Content</h3>
              <p className="text-gray-600 text-sm">
                Best YouTube courses automatically selected for each topic
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-4xl mb-3">🎓</div>
              <h3 className="font-bold text-lg mb-2">Smart Assessments</h3>
              <p className="text-gray-600 text-sm">
                AI-generated quizzes to test your knowledge after each course
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-4xl mb-3">📊</div>
              <h3 className="font-bold text-lg mb-2">Track Progress</h3>
              <p className="text-gray-600 text-sm">
                Monitor your learning journey and unlock courses sequentially
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Start Your Learning Journey?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of learners who are achieving their goals with
            AI-powered personalized roadmaps.
          </p>
          <Link
            href="/register"
            className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-50 transition shadow-lg inline-block"
          >
            Create Free Account
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2026 AI Course Recommendation Platform. Powered by AI.
          </p>
        </div>
      </footer>
    </div>
  );
}
