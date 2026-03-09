import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]); // parallax
  const rotate = useTransform(scrollYProgress, [0, 1], [-5, 5]);

  return (
    <section
      id="about"
      className="relative z-10min-h-screen bg-neutral-900 text-white flex items-center px-6 py-20 overflow-hidden"
    >
      {/* Floating Background Glow */}
      <motion.div
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute w-72 h-72 bg-purple-600 rounded-full blur-3xl opacity-20 top-20 right-10"
      />

      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute w-56 h-56 bg-blue-600 rounded-full blur-3xl opacity-20 bottom-20 left-10"
      />

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">

        {/* LEFT TEXT */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)", x: -50 }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)", x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-7xl font-black mb-8 italic tracking-tighter">
            ABOUT <span className="text-purple-500">ME</span>
          </h2>

          <p className="text-gray-400 text-lg leading-relaxed mb-8 font-medium">
            I am a passionate <span className="text-white">Frontend & MERN Stack Developer</span> focused on
            building responsive, scalable, and user-friendly web applications.
          </p>

          <p className="text-gray-400 text-lg leading-relaxed font-medium">
            I build applications with strong logic, reusable components,
            and performance-focused design.
          </p>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          ref={ref}
          style={{ y, rotate }}
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="relative"
        >
          <motion.img
            src="/ChatGPT.png"
            alt="Profile"
            className="rounded-3xl shadow-2xl"
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          />

          {/* Animated Glow Pulse */}
          <motion.div
            animate={{ opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute inset-0 rounded-3xl bg-purple-500 blur-3xl -z-10"
          />
        </motion.div>

      </div>
    </section>
  );
}