import React from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink, Trophy } from "lucide-react";

const ProjectCard = ({ project }) => {
  const { title, description, tags, github, demo, stats, image } = project;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      className="group relative bg-[#0f0f0f] border border-white/5 rounded-2xl overflow-hidden flex flex-col transition-all duration-500 hover:border-emerald-500/30 hover:shadow-[0_20px_50px_rgba(16,185,129,0.1)]"
    >
      {/* Image */}
      <div className="relative h-64 w-full overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Hover buttons */}
        <div className="absolute top-6 right-6 z-20 flex gap-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="p-3 bg-black/50 backdrop-blur-md rounded-full text-white hover:bg-emerald-500 transition-colors"
            >
              <Github size={20} />
            </a>
          )}
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noreferrer"
              className="p-3 bg-black/50 backdrop-blur-md rounded-full text-white hover:bg-emerald-500 transition-colors"
            >
              <ExternalLink size={20} />
            </a>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col">
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-bold tracking-widest uppercase px-3 py-1 bg-white/5 text-gray-400 rounded-full border border-white/10 group-hover:border-emerald-500/20 group-hover:text-emerald-400 transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>

        <h3 className="text-2xl font-bold text-white mb-2 tracking-tight group-hover:text-emerald-400 transition-colors">
          {title}
        </h3>

        <p className="text-gray-400 text-sm leading-relaxed flex-1 mb-4">
          {description}
        </p>

        {/* Stats */}
        {stats && (
          <div className="flex items-center gap-4 pt-2 border-t border-white/10">
            <div className="flex items-center gap-2">
              <Trophy size={14} className="text-emerald-500" />
              <span className="text-[11px] font-bold text-gray-300 uppercase">
                {stats}
              </span>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default ProjectCard;
