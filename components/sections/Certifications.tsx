"use client";

import { motion } from "framer-motion";
import { Award, Calendar, ExternalLink, Code, Coffee, Network, FileCode, Database, Cloud } from "lucide-react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PythonIcon = () => <span className="text-xl">🐍</span>;

const certifications = [
  {
    title: "Java Programming",
    issuer: "TCDS",
    issuedDate: "8/2024",
    expiryDate: "1/2025",
    skills: ["Java", "OOPs"],
    icon: Coffee,
  },
  {
    title: "Data Structures & Algorithms",
    issuer: "Udemy",
    issuedDate: "7/2025",
    expiryDate: "1/2025",
    skills: ["Data Structures", "Algorithms", "Python"],
    icon: Network,
  },
  {
    title: "Python Programming",
    issuer: "Udemy",
    issuedDate: "5/2025",
    expiryDate: "1/2025",
    skills: ["Python"],
    icon: PythonIcon,
  },
  {
    title: "Frontend Development",
    issuer: "Simplilearn",
    issuedDate: "7/2025",
    expiryDate: "1/2025",
    skills: ["HTML", "CSS", "JavaScript"],
    icon: FileCode,
  },
  {
    title: "SQL",
    issuer: "Simplilearn",
    issuedDate: "7/2025",
    expiryDate: null,
    skills: ["SQL", "MySQL", "RDBMS"],
    icon: Database,
  },
  {
    title: "Cloud Computing",
    issuer: "Simplilearn",
    issuedDate: "7/2025",
    expiryDate: null,
    skills: ["AWS", "Cloud Fundamentals"],
    icon: Cloud,
  },
];

export default function Certifications() {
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
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
            delay: index * 0.1,
          }
        );
      }
    });
  }, []);

  return (
    <section id="certifications" className="section relative py-20">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text-premium mb-4">
            Certifications
          </h2>
          <p className="text-gray-600 text-lg">My professional certifications</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {certifications.map((cert, index) => {
            const TechIcon = cert.icon;
            return (
              <motion.div
                key={cert.title}
                ref={(el) => {
                  if (el) cardsRef.current[index] = el;
                }}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="glass-premium rounded-xl p-6 hover:shadow-glass-soft transition-all duration-300 group relative overflow-hidden"
              >
                {/* Soft gradient background on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-200/0 via-pink-200/0 to-blue-200/0 group-hover:from-purple-200/5 group-hover:via-pink-200/5 group-hover:to-blue-200/5 transition-all duration-300" />
                
                {/* Tech Icon - Top Left */}
                <div className="flex items-start gap-3 mb-4 relative z-10">
                  <div className="p-2 rounded-lg bg-white/5 border border-white/10 group-hover:bg-white/10 group-hover:border-white/20 transition-all duration-300">
                    {typeof TechIcon === "function" && TechIcon.name === "PythonIcon" ? (
                      <TechIcon />
                    ) : (
                      <TechIcon className="text-gray-600 group-hover:text-primary transition-colors duration-300" size={20} />
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-primary transition-colors duration-300">
                      {cert.title}
                    </h3>
                    <p className="text-gray-600 text-sm">{cert.issuer}</p>
                  </div>
                </div>

                <div className="space-y-2 mb-4 relative z-10">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar size={14} />
                    <span>Issued: {cert.issuedDate}</span>
                  </div>
                  {cert.expiryDate && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar size={14} />
                      <span>Expires: {cert.expiryDate}</span>
                    </div>
                  )}
                </div>

                <div className="mb-4 relative z-10">
                  <div className="flex items-center gap-2 text-sm font-medium text-gray-600 mb-2">
                    <Code size={14} />
                    <span>Skills:</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cert.skills.map((skill, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md border border-primary/20 group-hover:bg-primary/20 group-hover:border-primary/30 transition-all duration-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <motion.button
                  whileHover={{ x: 2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full mt-4 px-4 py-2 bg-primary/10 hover:bg-primary/20 text-gray-700 hover:text-primary font-medium rounded-lg flex items-center justify-center gap-2 border border-primary/20 hover:border-primary/30 transition-all duration-300 relative z-10"
                >
                  <span>View Certificate</span>
                  <ExternalLink size={16} />
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

