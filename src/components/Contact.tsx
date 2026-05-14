import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { Mail, Linkedin, Instagram, MessageCircle } from 'lucide-react';

export default function Contact() {
  const contacts = [
    {
      name: "Email",
      value: "ghinasalwaf0812@gmail.com",
      link: "mailto:ghinasalwaf0812@gmail.com",
      icon: <Mail className="w-6 h-6" />
    },
    {
      name: "LinkedIn",
      value: "linkedin.com/in/ghinasf/",
      link: "https://linkedin.com/in/ghinasf/",
      icon: <Linkedin className="w-6 h-6" />
    },
    {
      name: "Instagram",
      value: "@ghinaasf",
      link: "https://instagram.com/ghinaasf",
      icon: <Instagram className="w-6 h-6" />
    },
    {
      name: "WhatsApp",
      value: "+62 812 1370 5066",
      link: "https://wa.me/6281213705066",
      icon: <MessageCircle className="w-6 h-6" />
    }
  ];

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-surface -skew-x-12 transform translate-x-20 -z-10 opacity-50"></div>
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading title="Get In Touch" subtitle="Mari terhubung untuk diskusi lebih lanjut mengenai peluang kolaborasi." />
        
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {contacts.map((contact, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <a 
                href={contact.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center text-center p-8 bg-surface rounded-2xl border border-accent/20 shadow-sm hover:shadow-lg hover:border-accent/60 transition-all duration-300 group h-full hover:-translate-y-1"
              >
                <div className="w-14 h-14 rounded-full bg-accent-light flex items-center justify-center text-secondary group-hover:text-primary group-hover:bg-accent transition-colors duration-300 mb-6 shadow-sm border border-accent/10">
                  {contact.icon}
                </div>
                <h3 className="text-lg font-bold text-primary mb-2">{contact.name}</h3>
                <p className="text-sm text-secondary break-all">{contact.value}</p>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
