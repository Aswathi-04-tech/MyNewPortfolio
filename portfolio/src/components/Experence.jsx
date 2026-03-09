import { motion } from "framer-motion";

export default function Experience() {
  const experiences = [
    {
      role: "React Developer Intern",
      company: "Markalence Infotech",
      location: "Kochi",
      duration: "Jan 2026 – Present",
      points: [
        "Working on real-time client projects as a Frontend Developer.",
        "Developing responsive and dynamic UI using React.js, HTML, CSS & Tailwind CSS.",
        "Building reusable components and implementing modern UI/UX practices.",
        "Collaborating with backend teams to integrate REST APIs.",
        "Improving website performance and cross-browser compatibility."
      ],
    },
    {
      role: "Web Developer Intern",
      company: "Luminar Technolab",
      location: "Kochi",
      duration: "May 2025 – Nov 2025",
      points: [
        "Developed full-stack web applications using MERN stack.",
        "Built responsive interfaces using React.js and Tailwind CSS.",
        "Created reusable components and managed state with React Hooks.",
        "Developed and integrated REST APIs using Node.js & Express.js.",
        "Worked with MongoDB for database management.",
        "Gained additional exposure to Angular-based development."
      ],
    },
  ];

  return (
    <section
      id="experience"
      className="relative min-h-screen bg-black text-white px-6 py-32"
    >
      <div className="max-w-5xl mx-auto">

        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-5xl md:text-7xl font-black italic tracking-tight">
            MY <span className="text-purple-500">EXPERIENCE</span>
          </h2>
          <p className="text-gray-400 mt-6 text-lg">
            My professional journey as a Full Stack Developer.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative border-l border-purple-500/30 pl-8 space-y-20">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Timeline Dot */}
              <span className="absolute -left-[38px] top-2 w-5 h-5 bg-purple-500 rounded-full shadow-lg shadow-purple-500/50"></span>

              <div className="bg-neutral-900/60 backdrop-blur-xl p-8 rounded-3xl border border-white/5 hover:border-purple-500/30 transition-all duration-500">
                
                <h3 className="text-2xl font-bold text-purple-400">
                  {exp.role}
                </h3>

                <div className="text-gray-400 mt-2 text-sm">
                  {exp.company} • {exp.location}
                </div>

                <div className="text-gray-500 text-sm mb-6">
                  {exp.duration}
                </div>

                <ul className="space-y-3 text-gray-300">
                  {exp.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-purple-500 mt-1">▹</span>
                      {point}
                    </li>
                  ))}
                </ul>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}