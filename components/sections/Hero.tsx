"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Download, ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const floatingShapesRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    // Floating shapes animation
    floatingShapesRef.current.forEach((shape, index) => {
      if (shape) {
        gsap.to(shape, {
          y: "random(-30, 30)",
          x: "random(-30, 30)",
          duration: "random(3, 5)",
          repeat: -1,
          yoyo: true,
          ease: "power1.inOut",
          delay: index * 0.5,
        });
      }
    });
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="section flex items-center justify-center relative overflow-hidden"
    >
      {/* Dark theme gradient background */}
      <div className="absolute inset-0 bg-[#030014]" />
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-cyan-900/20" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-[#030014] to-[#030014]" />
      
      {/* Floating Background Shapes - Dark theme */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          ref={(el) => {
            if (el) floatingShapesRef.current[0] = el;
          }}
          className="floating-shape w-96 h-96 bg-purple-600/20 rounded-full blur-[100px] top-20 left-10"
        />
        <div
          ref={(el) => {
            if (el) floatingShapesRef.current[1] = el;
          }}
          className="floating-shape w-80 h-80 bg-cyan-600/20 rounded-full blur-[100px] top-40 right-20"
        />
        <div
          ref={(el) => {
            if (el) floatingShapesRef.current[2] = el;
          }}
          className="floating-shape w-72 h-72 bg-pink-600/20 rounded-full blur-[100px] bottom-20 left-1/2"
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-5xl mx-auto text-center px-4"
      >
        <motion.div
          variants={itemVariants}
          className="mb-6 relative"
        >
          <motion.h1
            className="text-6xl md:text-8xl font-extrabold mb-6 gradient-text-premium relative z-10 tracking-tight"
            whileHover={{ scale: 1.02 }}
          >
            Sabarinathan A
          </motion.h1>
          {/* Glowing accent border */}
          <motion.div
            className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-3/4 h-32 bg-purple-500/20 blur-[60px] -z-10"
            animate={{
              opacity: [0.3, 0.6, 0.3],
              scale: [0.8, 1.1, 0.8],
            }}
            transition={{ duration: 4, repeat: Infinity }}
          />
        </motion.div>

        <motion.div 
          variants={itemVariants} 
          className="mb-8"
        >
          <h2 className="text-2xl md:text-3xl text-gray-300 font-medium mb-4">
            Aspiring IT Developer | DSA in Java | Cloud & Web Technologies Enthusiast
          </h2>
        </motion.div>

        <motion.div 
          variants={itemVariants} 
          className="mb-12"
        >
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            I am an aspiring IT professional with strong fundamentals in C, Java, Python, SQL, and web technologies, and a keen interest in cloud computing. I am eager to gain industry experience, learn new technologies, and enhance my skills to deliver high-quality, innovative applications.
          </p>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <motion.a
            href="https://github.com/Sabarinathan1711"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="glass-premium px-6 py-3 rounded-full flex items-center gap-2 text-white hover:text-white relative overflow-hidden group border border-white/10 hover:border-purple-500/50 transition-all hover:shadow-[0_0_20px_rgba(168,85,247,0.4)]"
          >
            <Github size={20} className="relative z-10" />
            <span className="relative z-10">GitHub</span>
          </motion.a>

          <motion.a
            href="https://www.linkedin.com/in/sabarinathan11/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="glass-premium px-6 py-3 rounded-full flex items-center gap-2 text-white hover:text-white relative overflow-hidden group border border-white/10 hover:border-cyan-500/50 transition-all hover:shadow-[0_0_20px_rgba(6,182,212,0.4)]"
          >
            <Linkedin size={20} className="relative z-10" />
            <span className="relative z-10">LinkedIn</span>
          </motion.a>

          <motion.a
            href="/resume.pdf"
            download
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-full flex items-center gap-2 bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 text-white font-semibold hover:shadow-[0_0_30px_rgba(236,72,153,0.5)] transition-all relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <Download size={20} className="relative z-10" />
            <span className="relative z-10">Download Resume</span>
            <ArrowRight size={18} className="relative z-10" />
          </motion.a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          variants={itemVariants}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-2"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-3 bg-white/50 rounded-full"
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

