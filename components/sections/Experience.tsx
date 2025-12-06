"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, Code, Users, Zap, CheckCircle } from "lucide-react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const experience = {
  company: "Naveen Software Solutions",
  position: "Frontend Developer",
  location: "Coimbatore",
  period: "Sep 2024 – Oct 2024",
  responsibilities: [
    "Built responsive web pages with HTML, CSS, JS",
    "Worked with backend & design teams",
    "Hands-on with React.js, Git, workflow management",
    "Improved debugging & performance",
    "Worked in Agile environment",
  ],
};

export default function Experience() {
  const cardRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLLIElement[]>([]);

  useEffect(() => {
    if (cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        {
          opacity: 0,
          x: -100,
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }

    itemsRef.current.forEach((item, index) => {
      if (item) {
        gsap.fromTo(
          item,
          {
            opacity: 0,
            x: -30,
          },
          {
            opacity: 1,
            x: 0,
            duration: 0.5,
            delay: 0.3 + index * 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    });
  }, []);

  return (
    <section id="experience" className="section relative py-20">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text-premium mb-4">
            Experience
          </h2>
          <p className="text-gray-400 text-lg">My professional journey</p>
        </motion.div>

        <div
          ref={cardRef}
          className="glass-premium rounded-2xl p-8 md:p-10 hover:shadow-glow-purple border border-white/10 hover:border-purple-500/50 transition-all duration-300 relative overflow-hidden group"
        >
          {/* Gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 via-pink-500/0 to-cyan-500/0 group-hover:from-purple-500/10 group-hover:via-pink-500/10 group-hover:to-cyan-500/10 transition-all duration-500" />
          <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6 relative z-10">
            <div className="mb-4 md:mb-0">
              <div className="flex items-center gap-3 mb-2">
                <motion.div
                  className="p-3 bg-gradient-to-br from-purple-500/20 via-pink-500/20 to-cyan-500/20 rounded-lg border border-purple-500/30"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                >
                  <Briefcase className="text-purple-400" size={24} />
                </motion.div>
                <div>
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    {experience.position}
                  </h3>
                  <p className="text-xl bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent font-semibold">
                    {experience.company}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                <span>{experience.period}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span>{experience.location}</span>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6">
            <h4 className="text-lg font-semibold text-gray-200 mb-4 flex items-center gap-2">
              <Code size={18} />
              Key Responsibilities:
            </h4>
            <ul className="space-y-3">
              {experience.responsibilities.map((responsibility, index) => (
                <li
                  key={index}
                  ref={(el) => {
                    if (el) itemsRef.current[index] = el;
                  }}
                  className="flex items-start gap-3 text-gray-300"
                >
                  <CheckCircle
                    className="text-accent mt-1 flex-shrink-0"
                    size={18}
                  />
                  <span>{responsibility}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Skills Tags */}
          <div className="mt-6 pt-6 border-t border-white/10">
            <div className="flex flex-wrap gap-2">
              {["HTML", "CSS", "JavaScript", "React.js", "Git", "Agile"].map(
                (skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full border border-primary/30"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

