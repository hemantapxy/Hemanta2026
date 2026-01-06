import React from 'react';
import { motion } from 'framer-motion';
import { skillGroups } from '../data/skills.js'; // Import your data

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 bg-[#050505]">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-white mb-4 tracking-tight">Technical Proficiency</h2>
          <p className="text-gray-400 max-w-xl">
            A comprehensive overview of my specialized skills and the tools I use to build scalable web applications.
          </p>
        </div>

        {/* The Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillGroups.map((group) => {
            const Icon = group.icon; // Extract icon component
            return (
              <motion.div 
                key={group.id}
                whileHover={{ y: -8 }}
                className="p-8 rounded-[2.5rem] bg-white/5 border border-white/10 hover:border-white/20 transition-all"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${group.bgColor}`}>
                  <Icon size={28} className={group.color} />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-4">{group.title}</h3>
                
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span 
                      key={skill} 
                      className="text-[11px] font-medium px-3 py-1 rounded-full bg-white/5 text-gray-400 border border-white/5"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;