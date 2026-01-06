import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, Mail, ArrowUp, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative bg-[#050505] pt-20 pb-10 px-6 border-t border-white/5 overflow-hidden">
            {/* Background Decorative Gradient */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[300px] bg-emerald-500/5 blur-[120px] -z-10" />

            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">

                    {/* Brand Section */}
                    <div className="md:col-span-5 space-y-6">
                        <div className="flex items-center gap-2 group cursor-pointer w-fit">
                            <div className="bg-emerald-500 p-1.5 rounded-lg group-hover:bg-white transition-colors">
                                <Terminal size={20} className="text-black" />
                            </div>
                            <span className="font-bold text-2xl tracking-tighter text-white uppercase">
                                Hemanta<span className="text-emerald-500">.</span>Pradhan
                            </span>
                        </div>
                        <p className="text-gray-400 text-lg leading-relaxed max-w-sm">
                            Designing and building high-performance digital products with a focus on scale and user experience.
                        </p>
                        <div className="flex gap-4">
                            {[
                                { icon: Github, url: "https://github.com/hemantapxy" },
                                { icon: Linkedin, url: "https://linkedin.com/in/hemanta-pradhan-801146296/" },
                                { icon: Twitter, url: "https://x.com/hemantapxy" },
                                { icon: Mail, url: "mailto:hemantapxy@email.com" },
                            ].map(({ icon: Icon, url }, i) => (
                                <motion.a
                                    key={i}
                                    href={url}
                                    target={url.startsWith("http") ? "_blank" : "_self"}
                                    rel="noreferrer"
                                    whileHover={{ y: -5 }}
                                    className="p-3 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-emerald-400 hover:border-emerald-500/30 transition-all"
                                >
                                    <Icon size={20} />
                                </motion.a>
                            ))}
                        </div>

                    </div>

                    {/* Quick Links */}
                    <div className="md:col-span-3 space-y-6">
                        <h4 className="text-white font-bold uppercase tracking-widest text-sm">
                            Navigation
                        </h4>
                        <ul className="space-y-4 text-gray-400">
                            {[
                                { name: "Home", path: "/" },
                                { name: "Projects", path: "/projects" },
                                { name: "Skills", path: "/skills" },
                                { name: "Experience", path: "/experience" },
                                { name: "Contact", path: "/contact" },
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link
                                        to={link.path}
                                        className="hover:text-emerald-400 transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Status Section */}
                    <div className="md:col-span-4 space-y-6">
                        <h4 className="text-white font-bold uppercase tracking-widest text-sm">Current Status</h4>
                        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4">
                            <div className="flex items-center gap-3">
                                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                                <p className="text-sm text-gray-300 font-medium">Open for collaboration</p>
                            </div>
                            <p className="text-xs text-gray-500 leading-normal">
                                Looking for interesting projects in the FinTech, AI, or Web3 space.
                                Based in Odisha, working globally.
                            </p>
                            <button className="w-full py-3 bg-white text-black font-bold rounded-xl hover:bg-emerald-400 transition-all text-sm uppercase tracking-tighter">
                                Start a conversation
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="text-gray-500 text-xs font-mono">
                        © {currentYear} ALL RIGHTS RESERVED 
                    </div>

                    <button
                        onClick={scrollToTop}
                        className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
                    >
                        <span className="text-xs font-bold uppercase tracking-widest">Back to top</span>
                        <div className="p-2 rounded-full border border-white/10 group-hover:border-emerald-500 group-hover:text-emerald-500 transition-all">
                            <ArrowUp size={16} />
                        </div>
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;