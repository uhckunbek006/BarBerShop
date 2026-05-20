"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from '../i18n/useTranslation';
import { useStore } from '../store/useStore';
import Image from 'next/image';

export default function Masters() {
  const { t } = useTranslation();
  const { setBookingModalOpen } = useStore();

  const masters = [
    {
      id: 1,
      name: "Александр",
      specialty: "Top Barber",
      experience: "Опыт: 8 лет",
      image: "https://images.unsplash.com/photo-1618090584126-129cd1f3f043?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      name: "Данияр",
      specialty: "Senior Barber",
      experience: "Опыт: 5 лет",
      image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      name: "Максим",
      specialty: "Barber",
      experience: "Опыт: 3 года",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <section id="masters" className="py-24 bg-darker">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
            {t.masters.title}
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {masters.map((master, index) => (
            <motion.div
              key={master.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative h-[400px] mb-6 overflow-hidden">
                <Image 
                  src={master.image} 
                  alt={master.name} 
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-darker/90 via-darker/20 to-transparent opacity-60"></div>
                
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <button 
                    onClick={() => setBookingModalOpen(true)}
                    className="w-full bg-gold hover:bg-gold-hover text-darker font-bold py-3 uppercase text-sm tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    Записаться к мастеру
                  </button>
                </div>
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-serif font-bold text-white mb-1 group-hover:text-gold transition-colors">
                  {master.name}
                </h3>
                <p className="text-gold font-medium mb-2">{master.specialty}</p>
                <p className="text-gray-400 text-sm">{master.experience}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
