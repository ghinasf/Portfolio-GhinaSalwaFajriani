import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="pt-32 pb-20 md:pt-40 md:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen flex items-center">
      <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12 w-full">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-3/5 space-y-8"
        >
          <div>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-accent font-medium tracking-wide uppercase mb-2"
            >
              Hello, I'm
            </motion.p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-primary mb-4">
              Ghina Salwa Fajriani
            </h1>
            <h2 className="text-xl md:text-2xl text-secondary font-medium">
              Business Operations & Data Analysis Enthusiast
            </h2>
          </div>
          
          <p className="text-secondary leading-relaxed max-w-2xl text-lg">
            Lulusan S1 Teknik Informatika dengan keahlian di bidang manajemen operasional, analisis data, dan strategi digital. Berpengalaman langsung dalam mengelola administrasi, database, dan digitalisasi alur kerja perusahaan. Antusias untuk terus menghadirkan solusi berbasis data yang efisien dan mendukung pertumbuhan bisnis secara berkelanjutan.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <a 
              href="/cv-GhinaSalwaFajriani.pdf" 
              download
              className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-md font-medium hover:bg-secondary transition-all shadow-md hover:shadow-lg"
            >
              <Download size={18} />
              Download CV
            </a>
            <a 
              href="#projects" 
              className="inline-flex items-center gap-2 bg-accent-light text-primary border border-accent/30 px-6 py-3 rounded-md font-medium hover:border-accent hover:bg-accent/20 transition-all shadow-sm hover:shadow"
            >
              <ArrowRight size={18} />
              View Projects
            </a>
            <a 
              href="#contact" 
              className="inline-flex items-center gap-2 bg-transparent text-secondary px-6 py-3 rounded-md font-medium hover:text-primary transition-colors"
            >
              <Mail size={18} />
              Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full md:w-2/5 flex justify-center md:justify-end"
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
            <div className="absolute inset-0 bg-accent rounded-full opacity-20 blur-3xl transform translate-x-10 translate-y-10"></div>
            <div className="relative w-full h-full rounded-2xl overflow-hidden border-8 border-surface shadow-2xl">
              <img 
                src="/profile.jpg" 
                alt="Ghina Salwa Fajriani" 
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
