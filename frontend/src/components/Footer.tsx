import { Brain } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="py-20 border-t border-white/5 bg-cyber-black/50">
      <div className="container mx-auto px-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-8">
          <Brain className="text-cyber-blue" size={24} />
          <span className="text-lg font-black tracking-tighter gradient-text uppercase">AI Course Platform</span>
        </div>
        <p className="text-gray-500 text-sm font-medium tracking-widest uppercase mb-4">
          © 2026 INTELLIGENT SYSTEMS CORP. ALL RIGHTS RESERVED.
        </p>
        <div className="flex justify-center gap-8 text-xs font-bold uppercase tracking-widest text-gray-600">
          <Link href="/process" className="hover:text-white transition-colors">Protocol</Link>
          <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
          <Link href="#" className="hover:text-white transition-colors">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
