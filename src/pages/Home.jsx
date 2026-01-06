import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Cpu, Globe, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';

const Home = () => {
  // Animation variants for cleaner code
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-emerald-500/30 overflow-x-hidden">
      
      {/* 1. Hero Content */}
      <section className="relative pt-32 pb-20 px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
        {/* Animated Background Glow */}
        <div className="absolute top-0 -z-10 h-full w-full">
          <div className="absolute top-[-10%] left-[20%] h-[500px] w-[500px] rounded-full bg-emerald-500/10 blur-[120px]" />
          <div className="absolute bottom-0 right-[20%] h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-[120px]" />
        </div>

        <motion.div {...fadeIn} className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 text-xs font-mono mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          AVAILABLE FOR NEW PROJECTS
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-8xl font-bold tracking-tight mb-8"
        >
          Engineering <span className="bg-gradient-to-r from-emerald-400 to-blue-500 bg-clip-text text-transparent italic">Future-Proof</span> <br />
          Digital Experiences
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-gray-400 text-lg md:text-xl max-w-2xl mb-12 leading-relaxed"
        >
          I'm a  Full-Stack Developer specializing in building high-performance 
          applications with React 19, TypeScript, and Scalable Cloud Architectures.
        </motion.p>

        {/* CTA Buttons */}
    <motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ delay: 0.5 }}
  className="flex flex-wrap justify-center gap-4"
>
  <button className="px-8 py-4 bg-white text-black font-bold rounded-2xl hover:bg-emerald-400 transition-all flex items-center gap-2 group">
    Explore My Work
    <ArrowUpRight
      size={20}
      className="group-hover:rotate-45 transition-transform"
    />
  </button>

  <div className="flex items-center gap-2">
    {/* GitHub */}
    <a
      href="https://github.com/hemantapxy"
      target="_blank"
      rel="noopener noreferrer"
      className="p-4 rounded-2xl border border-white/10 hover:bg-white/5 transition-colors"
    >
      <Github size={20} />
    </a>

    {/* LinkedIn */}
    <a
      href="https://www.linkedin.com/in/hemanta-pradhan-801146296/"
      target="_blank"
      rel="noopener noreferrer"
      className="p-4 rounded-2xl border border-white/10 hover:bg-white/5 transition-colors"
    >
      <Linkedin size={20} />
    </a>

    {/* Email */}
    <a
      href="mailto:hemntapxy@email.com"
      className="p-4 rounded-2xl border border-white/10 hover:bg-white/5 transition-colors"
    >
      <Mail size={20} />
    </a>
  </div>
</motion.div>

      </section>

      {/* 2. The Bento Tech Stack (Professional Showcase) */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Main Skill Card */}
          <div className="md:col-span-2 row-span-2 p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm flex flex-col justify-between group">
            <Terminal className="text-emerald-400 mb-4" size={32} />
            <div>
              <h3 className="text-2xl font-bold mb-2">Full-Stack Mastery</h3>
              <p className="text-gray-400 text-sm">Building end-to-end solutions from optimized APIs to pixel-perfect UIs.</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {['React 19', 'Next.js', 'Node.js', 'MySQL'].map(s => (
                <span key={s} className="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-[10px] font-mono rounded-full border border-emerald-500/20">{s}</span>
              ))}
            </div>
          </div>

          {/* Cloud Card */}
          <div className="p-8 rounded-3xl border border-white/10 bg-white/5 flex flex-col items-center justify-center text-center hover:border-blue-500/50 transition-colors">
            <Globe className="text-blue-400 mb-2" size={28} />
            <h4 className="font-bold">Cloud Scalability</h4>
            <p className="text-xs text-gray-500 mt-1">AWS & Vercel Expert</p>
          </div>

          {/* Performance Card */}
          <div className="p-8 rounded-3xl border border-white/10 bg-white/5 flex flex-col items-center justify-center text-center hover:border-purple-500/50 transition-colors">
            <Cpu className="text-purple-400 mb-2" size={28} />
            <h4 className="font-bold">99+ Lighthouse</h4>
            <p className="text-xs text-gray-500 mt-1">SEO & Performance Focus</p>
          </div>

          {/* Years of Experience / Mini Stat */}
          <div className="md:col-span-2 p-8 rounded-3xl border border-white/10 bg-gradient-to-br from-emerald-500/20 to-blue-600/20 flex items-center justify-between">
            <div className="text-4xl font-black italic tracking-tighter">1 YEARS <br />EXPERIENCE</div>
            <div className="text-right text-xs font-mono opacity-50">SINCE 2025</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;