import useTheme from "./hooks/useTheme";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import BackToTop from "./components/layout/BackToTop";
import Hero from "./components/hero/Hero";
import About from "./components/about/About";
import Skills from "./components/skills/Skills";
import Projects from "./components/projects/Projects";
import Education from "./components/education/Education";
import LearningRoadmap from "./components/learning/LearningRoadmap";
import GitHub from "./components/github/GitHub";
import Contact from "./components/contact/Contact";

export default function App() {
  const [dark, toggleTheme] = useTheme();
  return (
    <>
      <Navbar dark={dark} toggleTheme={toggleTheme} />
      <main>
        <Hero /><About /><Skills /><Projects /><Education /><LearningRoadmap /><GitHub /><Contact />
      </main>
      <Footer /><BackToTop />
    </>
  );
}
