import React from "react";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experiences } from "../data/experience"; // ✅ must match export


const Experience = () => {
  return (
    <section id="experience" className="max-w-7xl mx-auto px-6 py-20">
      <div className="flex flex-col mb-12">
        <h2 className="text-4xl font-bold tracking-tighter">Experience</h2>
        <div className="h-1 w-20 bg-emerald-500 mt-2 rounded-full" />
      </div>

      <div className="flex flex-col gap-8">
        {experiences.map((exp) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#0f0f0f] p-6 rounded-2xl border border-white/10 shadow hover:shadow-[0_20px_50px_rgba(16,185,129,0.1)] transition-all"
          >
            <div className="flex items-center gap-3 mb-3">
              <Briefcase className="text-emerald-500" />
              <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
            </div>
            <p className="text-gray-400 italic mb-3">{exp.company} | {exp.duration}</p>
            <ul className="list-disc list-inside text-gray-300 space-y-1">
              {exp.description.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
