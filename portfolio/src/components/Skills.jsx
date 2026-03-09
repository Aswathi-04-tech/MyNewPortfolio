import { motion } from "framer-motion";
import { FaReact, FaNodeJs, FaHtml5, FaCss3Alt } from "react-icons/fa";
import { SiTailwindcss, SiMongodb, SiJavascript } from "react-icons/si";

export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      skills: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "Bootstrap"],
    },
    {
      title: "Backend",
      skills: ["Node.js", "Express.js", "Payload CMS"],
    },
    {
      title: "Database",
      skills: ["MongoDB"],
    },
    {
      title: "Tools",
      skills: ["Git", "GitHub", "VS Code", "Postman"],
    },
  ];
  return (
    <section
      id="skills"
      className="relative overflow-hidden min-h-screen bg-neutral-950 text-white px-6 py-32"
    >

      {/* 🌌 Floating Tech Icons (Outside Cards) */}

      {/* 🌌 Floating Tech Icons (Clear + Glow) */}

      <motion.div
        className="absolute top-20 left-10 text-purple-500 text-7xl opacity-60 blur-[1px]"
        animate={{ y: [0, -40, 0], rotate: [0, 10, -10, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      >
        <FaReact className="drop-shadow-[0_0_20px_rgba(168,85,247,0.8)]" />
      </motion.div>

      <motion.div
        className="absolute bottom-32 right-16 text-green-400 text-7xl opacity-60 blur-[1px]"
        animate={{ y: [0, 40, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      >
        <FaNodeJs className="drop-shadow-[0_0_20px_rgba(34,197,94,0.8)]" />
      </motion.div>

      <motion.div
        className="absolute top-1/2 left-1/4 text-orange-500 text-6xl opacity-60 blur-[1px]"
        animate={{ x: [0, 30, 0] }}
        transition={{ duration: 7, repeat: Infinity }}
      >
        <FaHtml5 className="drop-shadow-[0_0_20px_rgba(249,115,22,0.8)]" />
      </motion.div>

      <motion.div
        className="absolute bottom-20 left-1/3 text-blue-500 text-6xl opacity-60 blur-[1px]"
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      >
        <FaCss3Alt className="drop-shadow-[0_0_20px_rgba(59,130,246,0.8)]" />
      </motion.div>

      <motion.div
        className="absolute top-32 right-1/3 text-cyan-400 text-7xl opacity-60 blur-[1px]"
        animate={{ x: [0, -35, 0] }}
        transition={{ duration: 9, repeat: Infinity }}
      >
        <SiTailwindcss className="drop-shadow-[0_0_20px_rgba(34,211,238,0.8)]" />
      </motion.div>

      <motion.div
        className="absolute bottom-40 left-10 text-yellow-400 text-6xl opacity-60 blur-[1px]"
        animate={{ y: [0, -25, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      >
        <SiJavascript className="drop-shadow-[0_0_20px_rgba(250,204,21,0.8)]" />
      </motion.div>

      <motion.div
        className="absolute top-10 right-10 text-green-500 text-7xl opacity-60 blur-[1px]"
        animate={{ x: [0, 20, 0], y: [0, -20, 0] }}
        transition={{ duration: 11, repeat: Infinity }}
      >
        <SiMongodb className="drop-shadow-[0_0_20px_rgba(34,197,94,0.8)]" />
      </motion.div>

      {/* Main Content */}
      <div className="relative max-w-6xl mx-auto">

        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-5xl md:text-7xl font-black italic tracking-tighter">
            MY <span className="text-purple-500">SKILLS</span>
          </h2>
          <p className="text-gray-400 mt-6 text-lg font-medium">
            The technical arsenal I use to craft digital experiences.
          </p>
        </motion.div>

        {/* Skill Categories */}
        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-neutral-900/50 backdrop-blur-xl rounded-[2rem] p-10 border border-white/5 hover:border-purple-500/20 transition-all duration-500"
            >
              <h3 className="text-xs font-black uppercase tracking-[0.3em] mb-8 text-purple-400">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{
                      scale: 1.1,
                      backgroundColor: "rgba(168, 85, 247, 0.2)",
                    }}
                    className="px-5 py-2 bg-white/5 rounded-full text-sm font-bold text-gray-300 border border-white/5 hover:text-white transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

    </section>
  );
}