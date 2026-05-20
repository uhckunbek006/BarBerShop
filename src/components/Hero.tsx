"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from '../i18n/useTranslation';
import { useStore } from '../store/useStore';

export default function Hero() {
  const { t } = useTranslation();
  const { setBookingModalOpen } = useStore();

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1503951914875-452162b0f3f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")',
        }}
      >
        <div className="absolute inset-0 bg-darker/80 bg-gradient-to-t from-darker via-darker/50 to-transparent"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="text-gold tracking-[0.3em] uppercase text-sm font-bold mb-4 block">
            Premium Experience
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-6 leading-tight">
            {t.hero.title}
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          <p className="text-gray-300 text-lg md:text-2xl mb-10 max-w-2xl mx-auto font-light">
            {t.hero.subtitle}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        >
          <button 
            onClick={() => setBookingModalOpen(true)}
            className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-darker bg-gold overflow-hidden transition-all duration-300 hover:bg-gold-hover hover:scale-105"
          >
            <span className="relative z-10 tracking-wider uppercase text-sm">{t.hero.bookNow}</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
