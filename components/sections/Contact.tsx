"use client";

import { motion } from "framer-motion";
import { Phone, Mail, Github, Linkedin, ExternalLink } from "lucide-react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "8807585466",
    link: "tel:8807585466",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Mail,
    label: "Email",
    value: "sabarirohini11@gmail.com",
    link: "mailto:sabarirohini11@gmail.com",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "Sabarinathan1711",
    link: "https://github.com/Sabarinathan1711",
    color: "from-gray-500 to-gray-700",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "sabarinathan11",
    link: "https://www.linkedin.com/in/sabarinathan11/",
    color: "from-blue-600 to-blue-800",
  },
];

export default function Contact() {
  const itemsRef = useRef<(HTMLDivElement | HTMLAnchorElement)[]>([]);

  useEffect(() => {
    itemsRef.current.forEach((item, index) => {
      if (item) {
        gsap.fromTo(
          item,
          {
            opacity: 0,
            scale: 0.8,
            y: 30,
          },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.6,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: item,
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
    <section id="contact" className="section relative py-20">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text-premium mb-4">
            Contact
          </h2>
          <p className="text-gray-600 text-lg">Get in touch with me</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactInfo.map((contact, index) => {
            const Icon = contact.icon;
            return (
              <motion.a
                key={contact.label}
                href={contact.link}
                target={contact.link.startsWith("http") ? "_blank" : "_self"}
                rel={contact.link.startsWith("http") ? "noopener noreferrer" : undefined}
                ref={(el) => {
                  if (el) itemsRef.current[index] = el;
                }}
                whileHover={{ y: -10, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="glass-premium rounded-2xl p-6 hover:shadow-glow-purple border border-white/10 hover:border-purple-500/50 transition-all duration-300 group relative overflow-hidden"
              >
                {/* Gradient Background on Hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${contact.color} opacity-0 group-hover:opacity-30 transition-opacity duration-500`}
                />

                <div className="relative z-10 text-center">
                  <div className="inline-flex p-4 bg-primary/20 rounded-full mb-4 group-hover:bg-primary/30 transition-colors">
                    <Icon className="text-primary" size={28} />
                  </div>
                  <h3 className="text-sm font-semibold text-gray-600 mb-2">
                    {contact.label}
                  </h3>
                  <p className="text-gray-800 font-medium group-hover:text-primary transition-colors">
                    {contact.value}
                  </p>
                  {contact.link.startsWith("http") && (
                    <div className="mt-2 flex items-center justify-center gap-1 text-xs text-gray-500 group-hover:text-primary transition-colors">
                      <span>Visit</span>
                      <ExternalLink size={12} />
                    </div>
                  )}
                </div>

                {/* Glow Effect */}
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300 blur-xl" />
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

