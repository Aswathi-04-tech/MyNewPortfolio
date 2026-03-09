import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

const projects = [
  {
    title: "Luminar Connect",
    image: "/luminar.png",
    description: "A LinkedIn-style social media platform built using the MERN stack.",
    tech: ["React", "Express", "MongoDB"],
    github: "https://github.com/Aswathi-04-tech/Luminar_connect_socialmedia",
    demo: "https://luminarconnectcom.netlify.app",
  },
  {
    title: "Beatify Music",
    image: "/beatify.png",
    description: "A comprehensive music streaming application with dynamic audio playback.",
    tech: ["React", "laravel"],
    github: "#",
    demo: "https://beatifyeee.netlify.app",
  },

  {
    title: "flavoryx",
    image: "/flavoryx.png",
    description: "Modern restaurant UI with smooth animations and layout.",
    tech: ["React", "Tailwind", "Motion"],
    github: "https://github.com/Aswathi-04-tech/RESTAURENT_WEBSITE",
    demo: "https://restaurent-website-alpha.vercel.app/",
  },
  {
    title: "Recipe Book",
    image: "/recipebook.png",
    description: "Responsive recipe application with search & filter functionality.",
    tech: ["React", "Redux", "API"],
    github: "#",
    demo: "https://recipe-app-reduxcom.netlify.app",
  },
  {
    title: "Pet Adoption Portal",
    image: "/petadoptal.png",
    description: "A platform connecting adorable pets with their forever homes.",
    tech: ["React", "TailwindCSS",],
    github: "#",
    demo: "https://pet-adoption-portal123.netlify.app",
  }
];


const ProjectCard = ({ project, index }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Parallax: Scale and rotation based on scroll position
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1, 0.85]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [10, 0, -10]);
  const opacity = useTransform(scrollYProgress, [0.3, 0.5, 0.7], [0, 1, 0]);

  return (
    <motion.div
      ref={ref}
      style={{
        scale,
        rotateX,
        opacity,
        perspective: "1200px",
      }}
      whileHover={{
        scale: 1.03,
        rotateY: 8,
        rotateX: 4,
        z: 30
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative flex-shrink-0 w-[320px] sm:w-[550px] h-[450px] sm:h-[650px] bg-neutral-900 rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/5 group snap-center cursor-pointer"
    >
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
        <div className="absolute inset-0 bg-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      <div className="absolute top-8 right-8 z-20">
        <span className="px-5 py-2 bg-black/40 backdrop-blur-xl border border-white/10 rounded-full text-xs font-bold tracking-[0.2em] text-purple-400">
          SCENE {index + 1}
        </span>
      </div>

      <div className="absolute bottom-0 left-0 p-10 w-full z-10">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          <div className="h-1 w-12 bg-purple-500 mb-6 group-hover:w-full transition-all duration-500" />
          <h3 className="text-5xl font-black text-white mb-4 italic tracking-tight">{project.title}</h3>

          <p className="text-gray-400 text-lg mb-8 max-w-sm font-medium leading-relaxed">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-3 mb-10">
            {project.tech.map((t) => (
              <span key={t} className="px-4 py-1.5 bg-white/5 backdrop-blur-md rounded-full text-[10px] uppercase font-bold tracking-widest text-white border border-white/10">
                {t}
              </span>
            ))}
          </div>

          <div className="flex gap-6 items-baseline">
            <a href={project.github} className="flex items-center gap-2 group/btn font-bold text-white transition hover:text-purple-400">
              <FaGithub className="text-xl" />
              <span className="text-sm uppercase tracking-widest">Repository</span>
            </a>
            <a href={project.demo} className="flex items-center gap-2 group/btn font-bold text-white transition hover:text-purple-400">
              <FiExternalLink className="text-xl" />
              <span className="text-sm uppercase tracking-widest">Watch Live</span>
            </a>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};


export default function Projects() {
  const containerRef = useRef(null);
  const { scrollXProgress } = useScroll({
    container: containerRef,
  });

  const scaleX = useTransform(scrollXProgress, [0, 1], [0, 1]);

  return (
    <section id="projects" className="bg-neutral-950 py-32 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto mb-16 px-6">
        <motion.h2
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="text-5xl md:text-7xl font-black text-white"
        >
          My <span className="text-purple-500">Projects</span>

        </motion.h2>
        <p className="text-gray-400 mt-4 text-lg">
          Explore the projects I've built.
        </p>
      </div>

      {/* Horizontal Scroll Track */}
      <div
        ref={containerRef}
        className="flex gap-8 overflow-x-auto pb-24 no-scrollbar snap-x snap-mandatory px-[5%]"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {projects.map((project, index) => (
          <ProjectCard key={index} project={project} index={index} />
        ))}
      </div>

      {/* Progress Bar */}
      <div className="max-w-md mx-auto px-10">
        <div className="h-0.5 w-full bg-white/10 rounded-full overflow-hidden">
          <motion.div
            style={{ scaleX, originX: 0 }}
            className="h-full bg-purple-500 w-full"
          />
        </div>
        <div className="flex justify-between mt-4 text-[10px] font-bold tracking-[0.2em] text-gray-500 uppercase">
          <span>Start Reel</span>
          <span>End Credits</span>
        </div>
      </div>
    </section>
  );
}

