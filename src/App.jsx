import Navbar from "./components/Navbar";
import Background from "./components/Background";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import OtherProjects from "./sections/OtherProjects";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Expertise from "./sections/Expertise";
import Achievements from "./sections/Achievements";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Background />

      <main>
        <Hero />
        <Projects />
        <OtherProjects />
        <About />
        <Experience />
        <Expertise />
        <Achievements />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;