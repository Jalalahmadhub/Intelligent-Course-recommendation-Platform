'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Zap, Rocket, Brain } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  return (
    <div className="flex flex-col">
      <Navbar />


      {/* Hero Section */}
      <section className="relative py-20 px-6">
        <div className="container mx-auto text-center max-w-5xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-white/10 text-cyber-blue text-xs font-bold uppercase tracking-[0.2em] mb-8"
          >
            <Zap size={14} /> AI-Powered Personalized Education
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-6xl md:text-8xl font-black mb-8 leading-tight tracking-tighter"
          >
            MASTER ANY SKILL <br />
            <span className="gradient-text">WITH AI PRECISION</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Deploy your learning mission. Our AI architect constructs hyper-personalized 
            roadmaps with curated elite content and real-time assessments.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link href="/register" className="cyber-button px-10 py-5 text-lg group">
              Start Your Mission <ArrowRight className="inline-block ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/login" className="cyber-button-outline px-10 py-5 text-lg">
              Existing Agent Login
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats/Social Proof */}
      <section className="py-12 border-y border-white/5 bg-white/2">
        <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Learners', value: '10K+' },
            { label: 'Courses', value: '500+' },
            { label: 'Success Rate', value: '94%' },
            { label: 'AI Accuracy', value: '99.9%' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl font-black text-white mb-1">{stat.value}</div>
              <div className="text-xs font-bold uppercase tracking-widest text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Overview Teasers */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-5xl">
          <div className="grid md:grid-cols-2 gap-8">
            <Link href="/process" className="glass-panel p-10 rounded-3xl hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-16 h-16 rounded-2xl bg-cyber-blue/10 flex items-center justify-center mb-6">
                <Rocket className="text-cyber-blue group-hover:scale-110 transition-transform" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4 uppercase">The Process</h3>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Discover our 3-phase operational workflow: Objective Definition, AI Synthesis, and Validation Mastery.
              </p>
              <div className="text-cyber-blue font-bold uppercase tracking-widest text-xs flex items-center gap-2">
                Explore Workflow <ArrowRight size={14} />
              </div>
            </Link>

            <Link href="/technology" className="glass-panel p-10 rounded-3xl hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-16 h-16 rounded-2xl bg-cyber-purple/10 flex items-center justify-center mb-6">
                <Brain className="text-cyber-purple group-hover:scale-110 transition-transform" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4 uppercase">The Technology</h3>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Learn about the LLaMA 3.3-70B model, LangChain integrations, and dynamic API orchestrations powering the platform.
              </p>
              <div className="text-cyber-purple font-bold uppercase tracking-widest text-xs flex items-center gap-2">
                View Tech Stack <ArrowRight size={14} />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6">
        <div className="container mx-auto">
          <div className="glass-panel rounded-[3rem] p-12 md:p-24 text-center overflow-hidden relative">
             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink" />
             <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter">READY TO DEPLOY?</h2>
             <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto uppercase tracking-widest font-semibold">
               Join the elite circle of AI-enhanced learners today.
             </p>
             <Link href="/register" className="cyber-button px-12 py-6 text-xl">
               Initialize Account
             </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
