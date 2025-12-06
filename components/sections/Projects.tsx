"use client";

import { motion } from "framer-motion";
import { FolderOpen, ExternalLink, Code } from "lucide-react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "Bus Reservation System",
    description:
      "Applied OOP principles, used ArrayList, Date, SimpleDateFormat, and Scanner. Supports real-time booking and prevents overbooking.",
    techStack: ["Java", "OOP", "ArrayList"],
    link: "#",
  },
  {
    title: "Movie Ticket Booking System",
    description:
      "Clean UI, seat selection, show details, and instant confirmation using JavaScript logic.",
    techStack: ["HTML", "CSS", "JavaScript"],
    link: "#",
  },
];

export default function Projects() {
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    cardsRef.current.forEach((card, index) => {
      if (card) {
        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 50,
            scale: 0.9,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
            delay: index * 0.2,
          }
        );
      }
    });
  }, []);

  return (
    <section id="projects" className="section relative py-20">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text-premium mb-4">
            Projects
          </h2>
          <p className="text-gray-600 text-lg">Some of my recent work</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              ref={(el) => {
                if (el) cardsRef.current[index] = el;
              }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass-premium rounded-2xl p-8 hover:shadow-glow-purple border border-white/10 hover:border-purple-500/50 transition-all duration-300 group relative overflow-hidden"
            >
              {/* Background Gradient on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 via-pink-500/0 to-cyan-500/0 group-hover:from-purple-500/10 group-hover:via-pink-500/10 group-hover:to-cyan-500/10 transition-all duration-500" />

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4 relative z-10">
                  <motion.div 
                    className="p-4 bg-gradient-to-br from-purple-500/20 via-pink-500/20 to-cyan-500/20 rounded-xl border border-purple-500/30"
                    whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <FolderOpen className="text-purple-400" size={32} />
                  </motion.div>
                </div>

                <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-3 group-hover:from-purple-300 group-hover:to-cyan-300 transition-all relative z-10">
                  {project.title}
                </h3>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="mb-6">
                  <div className="flex items-center gap-2 text-sm font-semibold text-gray-600 mb-3">
                    <Code size={16} />
                    <span>Tech Stack:</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full border border-primary/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <motion.a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 5, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-glow-pink transition-all relative overflow-hidden group/btn"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300" />
                  <span className="relative z-10">View Project</span>
                  <ExternalLink size={18} className="relative z-10" />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

