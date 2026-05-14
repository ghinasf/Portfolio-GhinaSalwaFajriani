import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { Users, Award, Calendar } from 'lucide-react';

export default function Organization() {
  const orgs = [
    {
      role: "Sekretaris Internal",
      org: "HIMA IFSI",
      icon: <Users className="w-6 h-6 text-accent" />,
      delay: 0
    },
    {
      role: "Member",
      org: "Novo Club - Paragon Corp Batch 3",
      icon: <Award className="w-6 h-6 text-accent" />,
      delay: 0.2
    }
  ];

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Organization Experience" subtitle="Keterlibatan aktif dalam organisasi untuk mengembangkan kepemimpinan dan kerjasama tim." />
        
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          {orgs.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: item.delay }}
              className="bg-surface rounded-2xl p-8 border border-accent/20 shadow-sm hover:border-accent/60 transition-all group hover:-translate-y-1"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-accent-light flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary">{item.role}</h3>
                  <p className="text-secondary font-medium">{item.org}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
