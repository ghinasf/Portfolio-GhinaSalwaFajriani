import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';

export default function Skills() {
  const softSkills = [
    "Time Management",
    "Communication",
    "Teamwork",
    "Problem Solving",
    "Relationship Building",
    "Organizational Skills"
  ];

  const hardSkills = [
    { name: "Microsoft Excel", level: 75 },
    { name: "Microsoft Word", level: 85},
    { name: "Microsoft PowerPoint", level: 80 },
    { name: "Figma", level: 75 },
    { name: "Canva", level: 85 },
    { name: "CapCut", level: 80 },
    { name: "MySQL", level: 75 },
    { name: "Python", level: 70 }
  ];

  return (
    <section id="skills" className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Skills & Expertise" subtitle="Kombinasi kemampuan teknis dan interpersonal yang saya miliki." />
        
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Soft Skills */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-primary mb-8 flex items-center gap-3">
              <span className="w-8 h-px bg-accent"></span>
              Soft Skills
            </h3>
            <div className="flex flex-wrap gap-3">
              {softSkills.map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="px-5 py-3 bg-accent-light/50 border border-accent/30 rounded-full text-secondary font-medium shadow-sm hover:border-accent hover:text-primary transition-all cursor-default"
                >
                  {skill}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Hard Skills */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-primary mb-8 flex items-center gap-3">
              <span className="w-8 h-px bg-accent"></span>
              Hard Skills
            </h3>
            <div className="space-y-6">
              {hardSkills.map((skill, index) => (
                <div key={index} className="w-full">
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-primary font-medium">{skill.name}</span>
                    <span className="text-xs text-secondary">{skill.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 + (index * 0.1), ease: "easeOut" }}
                      className="h-full bg-accent rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
