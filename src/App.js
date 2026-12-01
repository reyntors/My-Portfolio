
import Navbar from "./components/NavBar/navbar";
import Intro from "./components/intro/intro";
import Skills from "./components/Skills/skills";
import Experience from "./components/Experience/experience";
import Education from "./components/Education/education";
import Works from "./components/Works/works";
import Contact from "./components/Contact/contact";
import Footer from "./components/Footer/footer";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Intro />
      <Skills />
      <Experience />
      <Education />
      <Works />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
