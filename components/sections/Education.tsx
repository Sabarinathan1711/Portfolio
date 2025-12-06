"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar, Award, Code } from "lucide-react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const educationData = [
  {
    year: "2025–2026",
    institution: "Karpagam Academy of Higher Education",
    degree: "Information Technology, Computer Science",
    grade: "80%",
    activities: [
      "Cloud computing & cybersecurity workshops",
      "Team projects",
      "Career development programs",
    ],
    skills: ["Cloud Computing"],
  },
  {
    year: "2024–2025",
    institution: "Karpagam Academy of Higher Education",
    degree: "IT & Computer Science",
    grade: "80%",
    activities: [
      "IT Students Association",
      "Coding Club",
      "Hackathons, coding challenges",
      "Group projects, seminars",
    ],
    skills: ["DSA in Java", "MySQL", "Oracle SQL", "Power BI", "Project building"],
  },
  {
    year: "2023–2024",
    institution: "Karpagam Academy of Higher Education",
    degree: "IT & Computer Science",
    grade: "80%",
    activities: [
      "Programming fundamentals (C, Java, Python)",
      "Mini projects",
      "Lab-based learning",
    ],
    skills: ["C++", "Python", "Web Development", "MS Office"],
  },
  {
    year: "2022–2023",
    institution: "Bishop Ubagarasamy Higher Secondary School",
    degree: "12th Grade",
    grade: "",
    activities: [],
    skills: ["Web development basics"],
  },
  {
    year: "2020–2021",
    institution: "Bishop Ubagarasamy Higher Secondary School",
    degree: "10th Grade",
    grade: "",
    activities: [],
    skills: [],
  },
];

export default function Education() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    itemsRef.current.forEach((item, index) => {
      if (item) {
        gsap.fromTo(
          item,
          {
            opacity: 0,
            x: index % 2 === 0 ? -100 : 100,
            scale: 0.8,
          },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 80%",
              end: "top 50%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    });
  }, []);

  return (
    <section id="education" className="section relative py-20">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text-premium mb-4">
            Education
          </h2>
          <p className="text-gray-600 text-lg">My academic journey</p>
        </motion.div>

        <div ref={timelineRef} className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-pink-500 to-cyan-500 transform md:-translate-x-1/2 shadow-glow-purple" />

          <div className="space-y-12">
            {educationData.map((edu, index) => (
              <div
                key={index}
                ref={(el) => {
                  if (el) itemsRef.current[index] = el;
                }}
                className={`relative flex items-start ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline Dot */}
                <motion.div 
                  className="absolute left-8 md:left-1/2 w-4 h-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full border-4 border-background shadow-glow-purple transform md:-translate-x-1/2 z-10"
                  whileHover={{ scale: 1.5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                />

                {/* Content Card */}
                <div
                  className={`glass-premium rounded-2xl p-6 md:p-8 ml-16 md:ml-0 md:w-[45%] ${
                    index % 2 === 0 ? "md:mr-auto md:pr-12" : "md:ml-auto md:pl-12"
                  } hover:shadow-glow-purple border border-white/10 hover:border-purple-500/50 transition-all duration-300 relative overflow-hidden group`}
                >
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 via-pink-500/0 to-cyan-500/0 group-hover:from-purple-500/10 group-hover:via-pink-500/10 group-hover:to-cyan-500/10 transition-all duration-500" />
                  <div className="flex items-start gap-4 mb-4">
                    <div className="p-3 bg-primary/20 rounded-lg">
                      <GraduationCap className="text-primary" size={24} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 text-primary mb-2">
                        <Calendar size={16} />
                        <span className="text-sm font-semibold">{edu.year}</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">
                        {edu.institution}
                      </h3>
                      <p className="text-gray-700 mb-2">{edu.degree}</p>
                      {edu.grade && (
                        <div className="flex items-center gap-2 text-accent mb-3">
                          <Award size={16} />
                          <span className="text-sm font-medium">Grade: {edu.grade}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {edu.activities.length > 0 && (
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-600 mb-2">
                        Activities:
                      </h4>
                      <ul className="space-y-1">
                        {edu.activities.map((activity, i) => (
                          <li
                            key={i}
                            className="text-sm text-gray-700 flex items-start gap-2"
                          >
                            <span className="text-primary mt-1">•</span>
                            <span>{activity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {edu.skills.length > 0 && (
                    <div>
                      <h4 className="text-sm font-semibold text-gray-600 mb-2 flex items-center gap-2">
                        <Code size={14} />
                        Skills:
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {edu.skills.map((skill, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full border border-primary/30"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

