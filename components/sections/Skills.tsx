"use client";

import { motion } from "framer-motion";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { 
  Code2, 
  Palette, 
  FileCode, 
  Coffee, 
  Network, 
  Database, 
  Cloud, 
  BarChart3 
} from "lucide-react";

import { useRef, useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

// FIXED: Python icon (using emoji instead of missing lucide icon)
const PythonIcon = () => <span className="text-3xl">🐍</span>;

const skills = [
  { name: "HTML", icon: Code2, gradient: "from-amber-200 to-orange-200" },
  { name: "CSS", icon: Palette, gradient: "from-blue-200 to-cyan-200" },
  { name: "JavaScript", icon: FileCode, gradient: "from-yellow-200 to-amber-200" },
  { name: "Java", icon: Coffee, gradient: "from-pink-200 to-rose-200" },
  { name: "Data Structures & Algorithms", icon: Network, gradient: "from-purple-200 to-indigo-200" },
  { name: "Python", icon: PythonIcon, gradient: "from-green-200 to-emerald-200" },
  { name: "SQL", icon: Database, gradient: "from-cyan-200 to-blue-200" },
  { name: "Cloud Computing", icon: Cloud, gradient: "from-sky-200 to-blue-200" },
  { name: "Power BI", icon: BarChart3, gradient: "from-orange-200 to-amber-200" },
];

export default function Skills() {
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    cardsRef.current.forEach((card, index) => {
      if (card) {
        // Minimal 3D hover effect - removed aggressive tilt

        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 20,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
            },
            delay: index * 0.05,
          }
        );
      }
    });
  }, []);

  return (
    <section id="skills" className="section relative py-20">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text-premium mb-4">
            Skills
          </h2>
          <p className="text-gray-600 text-lg">Technologies I work with</p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {skills.map((skill, index) => {
            const IconComponent = skill.icon;
            const isPython = skill.name === "Python";
            return (
              <motion.div
                key={skill.name}
                ref={(el) => {
                  if (el) cardsRef.current[index] = el;
                }}
                className="glass-premium rounded-xl p-4 aspect-square flex flex-col items-center justify-center cursor-pointer group relative overflow-hidden"
                style={{ transformStyle: "preserve-3d" }}
                whileHover={{ scale: 1.03, y: -2 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                {/* Soft gradient background on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${skill.gradient} opacity-0 group-hover:opacity-15 transition-opacity duration-300`}
                />

                {/* Centered Icon */}
                <div className="relative z-10 mb-2 flex items-center justify-center">
                  {isPython ? (
                    <div className="text-3xl">{<PythonIcon />}</div>
                  ) : (
                    <IconComponent 
                      size={28} 
                      className="text-gray-500 group-hover:text-primary transition-colors duration-300"
                    />
                  )}
                </div>

                {/* Skill Name */}
                <div className="relative z-10 text-center">
                  <h3 className="text-xs font-medium text-gray-600 group-hover:text-gray-900 transition-colors duration-300 leading-tight">
                    {skill.name}
                  </h3>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  )
}
