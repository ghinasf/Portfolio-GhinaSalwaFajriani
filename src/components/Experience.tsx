import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { Briefcase, Calendar, MapPin, X, ChevronRight, ChevronLeft } from 'lucide-react';

export default function Experience() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const gallery = [
    { src: "/exp-1.jpg", title: "Penyerahan Buku Tabungan di MTs SIRNAMISKIN" },
    { src: "/exp-2.jpg", title: "Open Booth BSI di Gedung sabilulungan" },
    { src: "/exp-3.jpg", title: "Pengenalan Sistem Kepada Ibu Sava Nuraeni" },
    { src: "/exp-4.jpg", title: "Open Booth BSI Dalam Acara Bandung Fair di Kiara Artha Park" },
    { src: "/exp-5.jpg", title: "Saksi Pelaksanaan Akad" },
    { src: "/exp-6.jpg", title: "Foto Bersama Staff BSI KCP Bandung Kopo" },
    { src: "/exp-7.jpg", title: "Pembukaan Rekening Tabungan Haji di Pesantren Al-Basyariyah" }
  ];

  const openLightbox = (index: number) => setSelectedImage(index);
  const closeLightbox = () => setSelectedImage(null);
  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % gallery.length);
    }
  };
  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImage !== null) {
      setSelectedImage((selectedImage - 1 + gallery.length) % gallery.length);
    }
  };
  return (
    <section id="experience" className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Experience" subtitle="Perjalanan karir dan pengalaman profesional." />
        
        <div className="mt-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative pl-8 md:pl-0"
          >
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-px bg-gray-200"></div>
            <div className="md:hidden absolute left-[15px] top-0 bottom-0 w-px bg-gray-200"></div>

            {/* Experience Item */}
            <div className="relative mb-12 flex flex-col md:flex-row justify-between items-start md:items-center w-full">
              {/* Timeline dot */}
              <div className="absolute left-[-33px] md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 rounded-full bg-accent border-4 border-accent-light z-10 shadow-sm top-6 md:top-auto"></div>
              
              <div className="w-full md:w-5/12 mb-4 md:mb-0 md:text-right pr-0 md:pr-8">
                <h3 className="text-xl font-bold text-primary">Internship</h3>
                <h4 className="text-lg font-medium text-secondary mt-1">Bank Syariah Indonesia (BSI)</h4>
                <div className="flex items-center md:justify-end gap-4 mt-2 text-sm text-gray-500">
                  <span className="flex items-center gap-1"><MapPin size={14} /> KCP Bandung Kopo</span>
                </div>
              </div>

              <div className="w-full md:w-5/12 pl-0 md:pl-8">
                <div className="bg-surface p-6 rounded-xl border border-accent/20 shadow-sm hover:shadow-md transition-shadow">
                  <ul className="space-y-3 mb-8">
                    {[
                      "Membantu pelayanan nasabah dan promosi produk perbankan secara efektif.",
                      "Melakukan riset data kompetitor untuk mendukung strategi pemasaran cabang.",
                      "Mengelola administrasi dan data back office dengan teliti.",
                      "Berperan dalam digitalisasi pencatatan operasional cabang untuk meningkatkan efisiensi."
                    ].map((point, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 mr-3 flex-shrink-0"></span>
                        <span className="text-secondary text-sm md:text-base leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Activity Gallery */}
                  <div className="mt-8">
                    <h5 className="text-sm font-semibold text-primary mb-4 flex items-center gap-2">
                      <span className="w-4 h-px bg-accent"></span>
                      Dokumentasi Kegiatan
                    </h5>
                    
                    {/* Horizontal Scrollable Gallery */}
                    <div className="flex overflow-x-auto gap-4 pb-4 snap-x snap-mandatory scrollbar-thin scrollbar-thumb-accent scrollbar-track-accent-light/30">
                      {gallery.map((img, idx) => (
                        <div 
                          key={idx} 
                          onClick={() => openLightbox(idx)}
                          className="relative flex-none w-64 sm:w-72 h-48 sm:h-56 rounded-xl overflow-hidden shadow-sm group cursor-pointer snap-center border border-accent/10"
                        >
                          <img 
                            src={img.src} 
                            alt={img.title} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity flex items-end p-4">
                            <span className="text-white text-sm font-medium tracking-wide">{img.title}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </motion.div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          >
            <button 
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-white hover:text-accent transition-colors z-50"
            >
              <X size={32} />
            </button>

            <button 
              onClick={prevImage}
              className="absolute left-4 md:left-10 text-white hover:text-accent transition-colors z-50 p-2 bg-black/50 rounded-full"
            >
              <ChevronLeft size={32} />
            </button>

            <div className="relative max-w-4xl w-full max-h-[80vh] flex flex-col items-center" onClick={e => e.stopPropagation()}>
              <motion.img 
                key={selectedImage}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                src={gallery[selectedImage].src} 
                alt={gallery[selectedImage].title} 
                className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl"
              />
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-white mt-4 text-lg font-medium tracking-wide"
              >
                {gallery[selectedImage].title}
              </motion.p>
            </div>

            <button 
              onClick={nextImage}
              className="absolute right-4 md:right-10 text-white hover:text-accent transition-colors z-50 p-2 bg-black/50 rounded-full"
            >
              <ChevronRight size={32} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
