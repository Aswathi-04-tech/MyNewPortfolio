import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen bg-neutral-950 text-white px-6 py-32"
    >
      <div className="max-w-6xl mx-auto">

        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-5xl md:text-7xl font-black italic tracking-tighter">
            GET IN <span className="text-purple-500">TOUCH</span>
          </h2>
          <p className="text-gray-400 mt-6 text-lg font-medium">
            Let's build something cinematic together.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-20">

          {/* Left Side - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            {[
              { icon: <HiOutlineMail />, text: "aswathikanil04@gmail.com", link: "mailto:aswathikanil04@gmail.com" },
              { icon: <FaGithub />, text: "github.com/Aswathi-04-tech", link: "https://github.com/Aswathi-04-tech" },
              { icon: <FaLinkedin />, text: "www.linkedin.com/in/aswathi-k-anil", link: "https://www.linkedin.com/in/aswathi-k-anil" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + (i * 0.1) }}
                className="flex items-center gap-6 group cursor-pointer"
              >
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 group-hover:border-purple-500/50 group-hover:bg-purple-500/10 transition-all duration-500 text-3xl text-purple-400 group-hover:text-purple-300">
                  {item.icon}
                </div>
                <a
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xl font-bold text-gray-300 group-hover:text-white transition-colors"
                >
                  {item.text}
                </a>
              </motion.div>
            ))}
          </motion.div>

          {/* Right Side - Contact Form */}
         <form
  action="https://formspree.io/f/xvzbjlpj"
  method="POST"
  className="bg-neutral-900/50 backdrop-blur-xl p-10 rounded-[2.5rem] space-y-8 border border-white/5 shadow-2xl"
>
  <div className="space-y-6">
    <input
      type="text"
      name="name"
      placeholder="YOUR NAME"
      required
      className="w-full p-5 rounded-2xl bg-white/5 border border-white/5 focus:outline-none focus:border-purple-500/50 text-sm font-bold tracking-widest placeholder:text-gray-600"
    />

    <input
      type="email"
      name="email"
      placeholder="YOUR EMAIL"
      required
      className="w-full p-5 rounded-2xl bg-white/5 border border-white/5 focus:outline-none focus:border-purple-500/50 text-sm font-bold tracking-widest placeholder:text-gray-600"
    />

    <textarea
      rows="4"
      name="message"
      placeholder="YOUR MESSAGE"
      required
      className="w-full p-5 rounded-2xl bg-white/5 border border-white/5 focus:outline-none focus:border-purple-500/50 text-sm font-bold tracking-widest placeholder:text-gray-600 resize-none"
    ></textarea>
  </div>

  <button
    type="submit"
    className="w-full py-5 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 text-sm font-black tracking-[0.3em] uppercase"
  >
    Send Message
  </button>
</form>

        </div>
      </div>
    </section>
  );
}
