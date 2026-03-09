import Loader from "./components/Loader";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Contact from "./components/Contacts";
import Cursor from "./components/Cursor";
import Experience from "./components/Experence";

export default function App() {
  return (
    <div className="bg-slate-950 text-white overflow-x-hidden">
        <Cursor/>
      <Navbar/>
      <Loader />
      <Hero />
      <About/>
      <Skills/>
      <Experience/>
      <Projects />
      <Contact/>
    </div>
  );
}
