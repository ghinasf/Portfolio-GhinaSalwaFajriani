import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { Lightbulb, TrendingUp, Search, MonitorSmartphone } from 'lucide-react';

export default function About() {
  const focuses = [
    {
      icon: <TrendingUp className="w-6 h-6 text-accent" />,
      title: "Digital Marketing",
      description: "Menerapkan strategi pemasaran digital untuk meningkatkan brand awareness dan engagement."
    },
    {
      icon: <Search className="w-6 h-6 text-accent" />,
      title: "Business Data Analysis",
      description: "Menganalisis data bisnis dan riset pasar untuk menghasilkan insight yang actionable."
    },
    {
      icon: <Lightbulb className="w-6 h-6 text-accent" />,
      title: "Creative Content",
      description: "Mengembangkan konten kreatif yang menarik dan relevan dengan target audiens."
    },
    {
      icon: <MonitorSmartphone className="w-6 h-6 text-accent" />,
      title: "Tech-Business Integration",
      description: "Menjembatani solusi teknologi dengan kebutuhan strategi bisnis yang efektif."
    }
  ];

  return (
    <section id="about" className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="About Me" subtitle="Mengenal lebih dekat tentang minat dan fokus profesional saya." />
        
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 text-secondary text-lg leading-relaxed"
          >
            <p>
              Sebagai mahasiswa Teknik Informatika, saya memadukan pemahaman teknis dengan strategi bisnis. Saya percaya bahwa keputusan bisnis terbaik selalu lahir dari perpaduan antara analisis data yang kuat dan kreativitas.
            </p>
            <p>
              Fokus utama saya adalah mengoptimalkan teknologi untuk pemasaran digital, merancang kampanye berbasis data, dan membantu perusahaan mencapai pertumbuhan bisnis yang terukur serta inovatif.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {focuses.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-accent-light/30 p-6 rounded-xl border border-accent/20 shadow-sm hover:shadow-md transition-all hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-surface rounded-lg flex items-center justify-center mb-4 shadow-sm border border-accent/10">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold text-primary mb-2">{item.title}</h3>
                <p className="text-sm text-secondary">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
