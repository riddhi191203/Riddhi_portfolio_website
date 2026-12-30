import { useState } from "react";
import { AnimatePresence, MotionConfig } from "motion/react";
import CommandPalette from "./components/CommandPalette";
import CursorGlow from "./components/CursorGlow";
import Chatbot from "./components/Chatbot";
import CertificationEducation from "./components/CertificationEducation";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Loader from "./components/Loader";
import Marquee from "./components/Marquee";
import Projects from "./components/Projects";
import ResumeViewer from "./components/ResumeViewer";
import Skills from "./components/Skills";

export default function App() {
  const [showResume, setShowResume] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const openResume = () => setShowResume(true);

  return (
    <MotionConfig reducedMotion="user">
      <Loader />
      <CursorGlow />
      <Header onOpenResume={openResume} onOpenMenu={() => setMenuOpen(true)} />
      <CommandPalette open={menuOpen} setOpen={setMenuOpen} onOpenResume={openResume} />
      <main>
        <Hero onOpenResume={openResume} />
        <Marquee />
        <Projects />
        <Experience />
        <Skills />
        <CertificationEducation />
      </main>
      <Footer />
      <Chatbot onOpenResume={openResume} />
      <AnimatePresence>{showResume && <ResumeViewer onClose={() => setShowResume(false)} />}</AnimatePresence>
    </MotionConfig>
  );
}
