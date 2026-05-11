'use client';

import { motion } from 'framer-motion';
import { Brain, Globe, Zap, Network, Database, Lock } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function TechnologyPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow">
        {/* Header Section */}
        <section className="relative py-32 px-6">
          <div className="container mx-auto text-center max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter uppercase">
              NEXT-GEN <span className="gradient-text">TECHNOLOGY</span>
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              Powered by LLaMA 3.3-70B and advanced LangChain integrations, our system represents the absolute cutting edge of educational artificial intelligence.
            </p>
          </div>
        </section>

        {/* Tech Stack Details */}
        <section className="py-20 px-6 bg-white/2 border-y border-white/5">
          <div className="container mx-auto max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12">
              
              {/* Feature 1 */}
              <div className="glass-panel p-10 rounded-[2rem] hover:border-cyber-blue/30 transition-all">
                <div className="w-16 h-16 rounded-2xl bg-cyber-blue/10 flex items-center justify-center mb-8">
                  <Brain size={32} className="text-cyber-blue" />
                </div>
                <h3 className="text-2xl font-bold mb-4 uppercase">LLaMA 3.3-70B Inference</h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                  We utilize Meta's most powerful open-source model via Groq's high-speed inference engine. This allows for near-instantaneous parsing of your educational goals and the generation of highly complex, structured learning roadmaps.
                </p>
                <div className="text-xs font-black uppercase tracking-widest text-cyber-blue">Core Intelligence Engine</div>
              </div>

              {/* Feature 2 */}
              <div className="glass-panel p-10 rounded-[2rem] hover:border-cyber-purple/30 transition-all">
                <div className="w-16 h-16 rounded-2xl bg-cyber-purple/10 flex items-center justify-center mb-8">
                  <Network size={32} className="text-cyber-purple" />
                </div>
                <h3 className="text-2xl font-bold mb-4 uppercase">LangChain Orchestration</h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                  Our backend relies on LangChain to string together complex AI workflows. It manages prompt formatting, output parsing (ensuring strict JSON compliance), and API calls to external data sources.
                </p>
                <div className="text-xs font-black uppercase tracking-widest text-cyber-purple">Agentic Framework</div>
              </div>

              {/* Feature 3 */}
              <div className="glass-panel p-10 rounded-[2rem] hover:border-cyber-pink/30 transition-all">
                <div className="w-16 h-16 rounded-2xl bg-cyber-pink/10 flex items-center justify-center mb-8">
                  <Globe size={32} className="text-cyber-pink" />
                </div>
                <h3 className="text-2xl font-bold mb-4 uppercase">Global Platform APIs</h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                  The system dynamically interacts with YouTube Data API v3 and Udemy affiliate APIs. It bypasses generic search results to fetch high-rated, high-view-count educational content matching the exact parameters set by the LLM.
                </p>
                <div className="text-xs font-black uppercase tracking-widest text-cyber-pink">Content Acquisition</div>
              </div>

              {/* Feature 4 */}
              <div className="glass-panel p-10 rounded-[2rem] hover:border-cyber-green/30 transition-all">
                <div className="w-16 h-16 rounded-2xl bg-cyber-green/10 flex items-center justify-center mb-8">
                  <Database size={32} className="text-cyber-green" />
                </div>
                <h3 className="text-2xl font-bold mb-4 uppercase">FastAPI & SQLite Edge</h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                  Built on Python's FastAPI framework, our backend ensures low-latency communication between the Next.js frontend and the AI agents. User data and progression metrics are securely stored with optimized relational mapping.
                </p>
                <div className="text-xs font-black uppercase tracking-widest text-cyber-green">High-Performance Backend</div>
              </div>

            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
