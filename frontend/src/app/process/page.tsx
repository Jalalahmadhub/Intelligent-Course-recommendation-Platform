'use client';

import { motion } from 'framer-motion';
import { Target, Rocket, ShieldCheck, Search, Cpu, CheckCircle } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ProcessPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow">
        {/* Header Section */}
        <section className="relative py-32 px-6">
          <div className="container mx-auto text-center max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter uppercase">
              OPERATIONAL <span className="gradient-text">WORKFLOW</span>
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              Our proprietary methodology for accelerating human knowledge acquisition. We don't just find courses; we architect complete learning trajectories.
            </p>
          </div>
        </section>

        {/* Detailed Phases */}
        <section className="py-20 px-6 bg-white/2 border-y border-white/5">
          <div className="container mx-auto max-w-6xl">
            <div className="space-y-32">
              
              {/* Phase 1 */}
              <div className="grid md:grid-cols-2 gap-16 items-center">
                <div>
                  <div className="text-cyber-blue font-black tracking-[0.3em] uppercase text-sm mb-4">Phase 01</div>
                  <h2 className="text-4xl font-bold mb-6">Target Objective Definition</h2>
                  <p className="text-gray-400 text-lg leading-relaxed mb-8">
                    You begin by deploying your core objective using natural language. Whether it's "Master Quantum Computing" or "Learn React Native in 30 days," our system parses your intent, extracts key entities, and identifies the necessary prerequisite knowledge required to achieve your goal.
                  </p>
                  <ul className="space-y-4">
                    {[
                      "Semantic Analysis of User Input",
                      "Prerequisite Dependency Mapping",
                      "Skill Gap Identification"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-white font-semibold">
                        <Search className="text-cyber-blue" size={20} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="relative">
                   <div className="absolute inset-0 bg-cyber-blue/20 blur-3xl rounded-full" />
                   <div className="relative glass-panel p-12 rounded-[2rem] flex items-center justify-center border-cyber-blue/30">
                      <Target size={120} className="text-cyber-blue drop-shadow-[0_0_20px_rgba(0,212,255,0.8)]" />
                   </div>
                </div>
              </div>

              {/* Phase 2 */}
              <div className="grid md:grid-cols-2 gap-16 items-center">
                <div className="relative order-2 md:order-1">
                   <div className="absolute inset-0 bg-cyber-purple/20 blur-3xl rounded-full" />
                   <div className="relative glass-panel p-12 rounded-[2rem] flex items-center justify-center border-cyber-purple/30">
                      <Cpu size={120} className="text-cyber-purple drop-shadow-[0_0_20px_rgba(168,85,247,0.8)]" />
                   </div>
                </div>
                <div className="order-1 md:order-2">
                  <div className="text-cyber-purple font-black tracking-[0.3em] uppercase text-sm mb-4">Phase 02</div>
                  <h2 className="text-4xl font-bold mb-6">AI Synthesis & Aggregation</h2>
                  <p className="text-gray-400 text-lg leading-relaxed mb-8">
                    Our AI architect acts as a hyper-intelligent crawler, scouring the internet's most reputable platforms (YouTube, Udemy, Coursera) to aggregate the highest-quality educational material. It filters out outdated content, ensuring you only receive elite-tier information.
                  </p>
                  <ul className="space-y-4">
                    {[
                      "Multi-platform Content Scraping",
                      "Quality & Relevance Scoring",
                      "Chronological Structuring"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-white font-semibold">
                        <Rocket className="text-cyber-purple" size={20} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Phase 3 */}
              <div className="grid md:grid-cols-2 gap-16 items-center">
                <div>
                  <div className="text-cyber-green font-black tracking-[0.3em] uppercase text-sm mb-4">Phase 03</div>
                  <h2 className="text-4xl font-bold mb-6">Validation & Mastery Check</h2>
                  <p className="text-gray-400 text-lg leading-relaxed mb-8">
                    Learning without application is inefficient. As you progress through the generated roadmap, the platform deploys dynamic, AI-generated assessments. You must prove your mastery of the current module before unlocking the next tier of classified information.
                  </p>
                  <ul className="space-y-4">
                    {[
                      "Dynamic Quiz Generation",
                      "Real-time Knowledge Verification",
                      "Progressive Unlock System"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-white font-semibold">
                        <CheckCircle className="text-cyber-green" size={20} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="relative">
                   <div className="absolute inset-0 bg-cyber-green/20 blur-3xl rounded-full" />
                   <div className="relative glass-panel p-12 rounded-[2rem] flex items-center justify-center border-cyber-green/30">
                      <ShieldCheck size={120} className="text-cyber-green drop-shadow-[0_0_20px_rgba(34,197,94,0.8)]" />
                   </div>
                </div>
              </div>

            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
