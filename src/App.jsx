import Navbar from "./components/Navbar";
import Terminal from "./components/Terminal";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="bg-neutral-950 text-neutral-200 font-mono">
      <Navbar />
      <Terminal />
      <About />
      <Projects />
      <Skills />
      <Contact />
    </div>
  );
}

export default App;
