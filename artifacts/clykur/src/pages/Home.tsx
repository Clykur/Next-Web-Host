import { useState, useEffect } from "react";
import { motion, useScroll } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Capabilities from "@/components/Capabilities";
import Industries from "@/components/Industries";
import Process from "@/components/Process";
import Stats from "@/components/Stats";
import Projects from "@/components/Projects";
import Certifications from "@/components/Certifications";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative bg-background min-h-screen text-foreground overflow-x-hidden selection:bg-accent selection:text-white">
      {loading && <LoadingScreen />}
      
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-accent z-50 origin-left"
        style={{ scaleX: scrollYProgress }}
      />
      
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Capabilities />
        <Industries />
        <Process />
        <Stats />
        <Projects />
        <Certifications />
        <Testimonials />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
}
