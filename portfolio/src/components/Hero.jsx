import { motion } from "framer-motion";
import Waves from "./Waves";

export default function Hero() {
  return (
<section
  id="hero"
className="sticky top-0 h-screen z-0 bg-neutral-950 text-white flex items-center justify-center px-6">

  {/* 🌊 Waves Background */}
 <Waves
  lineColor="#6524ff"
  backgroundColor="transparent"
  waveSpeedX={0.02}
  waveSpeedY={0.01}
  waveAmpX={35}
  waveAmpY={18}
  friction={0.9}
  tension={0.01}
  maxCursorMove={100}
  xGap={14}
  yGap={36}
  className="absolute inset-0 w-full h-full"
/>
  <div className="relative z-10 max-w-4xl text-center">

        {/* Small Intro */}
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-gray-400 mb-4 tracking-wide"
        >
          Hi, I'm
        </motion.p>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-purple-400 via-blue-500 to-purple-600 bg-clip-text text-transparent"
        >
          Aswathi
        </motion.h1>

        {/* Role */}
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-6 text-xl md:text-2xl text-gray-300"
        >
          Frontend Developer | MERN Stack Developer
        </motion.h2>

        {/* Short Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-6 text-gray-400 max-w-2xl mx-auto"
        >
          I build modern, responsive, and scalable web applications
          with clean UI design and strong application logic.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-8 flex justify-center gap-6 flex-wrap"
        >
          <a
            href="#projects"
            className="px-6 py-3 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 hover:scale-105 transition-transform duration-300"
          >
            View Projects
          </a>

         <a
  href="/public/Aswathi k Anil.pdf"
  download
  className="px-6 py-3 rounded-full border border-gray-500 hover:bg-gray-800 transition duration-300"
>
  Download Resume
</a>
        </motion.div>
      </div>
    </section>
  );
}