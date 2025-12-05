import Hero from "./components/Hero"
import Navbar from "./components/Navbar"
import About from './components/About';
import Skills from './components/Skills';
import Projects from "./components/Projects";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="min-h-screen transition-colors duration-300 bg-linear-to-br from-slate-50 via-white to-slate-100 dark:bg-linear-to-br dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </div>
  )
}

export default App
