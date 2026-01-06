import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Menu, X, Github, Linkedin, Terminal, ArrowRight, Instagram } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", to: "/" },
    { name: "Skills", to: "/skills" },
    { name: "Projects", to: "/projects" },
    { name: "Contact", to: "/contact" },
    {name:"Experience", to:"/experience"}
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-[100] px-6 py-4">
      <div
        className={`max-w-7xl mx-auto px-6 py-3 rounded-2xl flex justify-between items-center transition ${
          scrolled
            ? "bg-black/60 backdrop-blur-xl border border-white/10"
            : "bg-transparent"
        }`}
      >
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-emerald-500 p-2 rounded-lg">
            <Terminal size={20} className="text-black" />
          </div>
          <span className="font-bold text-xl">Hemata<span className="text-emerald-500">.</span>Pradhan</span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <Link
              key={link.name}
              to={link.to}
              className="text-gray-400 hover:text-emerald-400 transition"
            >
              {link.name}
            </Link>
          ))}

          <Link
            to="/contact"
            className="bg-white text-black px-4 py-2 rounded-lg text-sm font-bold hover:bg-emerald-500 transition flex items-center gap-2"
          >
            Hire Me <ArrowRight size={14} />
          </Link>
        </div>

        {/* Mobile Button */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute top-24 left-6 right-6 bg-black border border-white/10 rounded-2xl p-6"
          >
            {navLinks.map(link => (
              <Link
                key={link.name}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className="block text-lg text-gray-300 mb-4"
              >
                {link.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
