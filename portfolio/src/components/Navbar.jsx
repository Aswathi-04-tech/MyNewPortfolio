import { useState } from "react";
import { Link } from "react-scroll";
import { FaBars, FaTimes } from "react-icons/fa";
import { motion, useScroll, useSpring } from "framer-motion";

export default function Navbar() {
  const [nav, setNav] = useState(false);
  const { scrollYProgress } = useScroll();

  // Spring for silky smooth movement
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const links = [
    { name: "About", to: "about" },
    { name: "Skills", to: "skills" },
    { name: "Projects", to: "projects" },
    { name: "Contact", to: "contact" },
  ];

  return (
    <nav className="fixed w-full bg-black/80 backdrop-blur-xl text-white z-50 border-b border-white/5">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">

        {/* Logo */}
        <motion.h1
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-black tracking-tighter bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent italic"
        >
          ASWATHI
        </motion.h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-10">
          {links.map((link, i) => (
            <motion.li
              key={link.name}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Link
                to={link.to}
                smooth={true}
                duration={800}
                offset={-70}
                className="relative py-2 text-sm font-bold uppercase tracking-widest text-gray-400 hover:text-white transition-colors cursor-pointer group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-purple-500 transition-all duration-300 group-hover:w-full" />
              </Link>
            </motion.li>
          ))}
        </ul>

        {/* Mobile Menu Icon */}
        <div
          className="md:hidden text-2xl cursor-pointer text-gray-400 hover:text-white transition-colors"
          onClick={() => setNav(!nav)}
        >
          {nav ? <FaTimes /> : <FaBars />}
        </div>
      </div>

      {/* Cinematic Progress Bar */}
      <motion.div
        className="h-[2px] bg-gradient-to-r from-purple-500 via-blue-500 to-purple-500 origin-left"
        style={{ scaleX }}
      />

      {/* Mobile Menu */}
      {nav && (
        <motion.ul
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-neutral-950 border-b border-white/5 text-center py-10 space-y-8 absolute w-full"
        >
          {links.map((link) => (
            <li key={link.name}>
              <Link
                to={link.to}
                smooth={true}
                duration={500}
                offset={-70}
                onClick={() => setNav(false)}
                className="text-xl font-bold uppercase tracking-[0.3em] text-gray-400 hover:text-purple-400 transition"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </motion.ul>
      )}
    </nav>
  );
}
