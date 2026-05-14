import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { ExternalLink, PlayCircle, FileText, Video } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: "Sistem Manajemen Logbook Digital",
      client: "Bank Syariah Indonesia",
      icon: <FileText className="w-8 h-8 text-accent" />,
      description: "Pengembangan sistem digital untuk menggantikan pencatatan tamu fisik, meningkatkan efisiensi dan akurasi data pengunjung cabang.",
      features: [
        "Digitalisasi pencatatan tamu fisik ke website",
        "Self-service registration",
        "Dashboard real-time",
        "Export laporan Excel/PDF"
      ],
      linkText: "View Source Code",
      linkHref: "https://github.com/ghinasf/finalprojectintern.git",
      delay: 0
    },
    {
      title: "Kampanye Video Marketing Produk BSI",
      client: "Bank Syariah Indonesia",
      icon: <Video className="w-8 h-8 text-accent" />,
      description: "Perancangan dan eksekusi kampanye video marketing untuk meningkatkan brand awareness dan edukasi nasabah terkait produk unggulan BSI.",
      features: [
        "Video promosi investasi emas BYOND",
        "Video kampanye BSI Tabungan Haji Muda",
        "Fokus pada brand awareness",
        "Edukasi nasabah yang interaktif"
      ],
      linkText: "Watch Video",
      linkHref: "https://drive.google.com/drive/folders/1qtUHUc5wHwc9QAhnSkc32zQU2HSl9Eni?usp=drive_link", // Replace with Google Drive link
      delay: 0.2
    }
  ];

  return (
    <section id="projects" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Selected Projects" subtitle="Portofolio karya dan proyek yang telah saya kembangkan." />
        
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: project.delay }}
              className="bg-surface rounded-2xl overflow-hidden border border-accent/20 shadow-sm hover:shadow-xl hover:border-accent/40 transition-all duration-300 group flex flex-col h-full"
            >
              <div className="p-8 flex-grow">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-16 h-16 rounded-xl bg-accent-light flex items-center justify-center shadow-sm group-hover:bg-accent/20 transition-colors">
                    {project.icon}
                  </div>
                  <span className="text-xs font-medium px-3 py-1 bg-accent-light text-secondary rounded-full border border-accent/20">
                    {project.client}
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold text-primary mb-3 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-secondary mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="space-y-2 mb-8">
                  <h4 className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Key Features</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {project.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-secondary">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent mr-2 flex-shrink-0"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-8 pt-0 mt-auto">
                <a 
                  href={project.linkHref}
                  className="inline-flex items-center gap-2 text-primary font-medium hover:text-accent transition-colors group/link"
                >
                  {project.linkText === "Watch Video" ? <PlayCircle size={18} /> : <ExternalLink size={18} />}
                  <span className="relative overflow-hidden">
                    {project.linkText}
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-accent transform origin-left scale-x-0 transition-transform group-hover/link:scale-x-100"></span>
                  </span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
