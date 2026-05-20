"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from '../i18n/useTranslation';
import { useStore } from '../store/useStore';

export default function Services() {
  const { t } = useTranslation();
  const { setBookingModalOpen } = useStore();

  const services = [
    {
      id: 1,
      name: "Мужская стрижка",
      description: "Классическая или модельная стрижка с мытьем головы и укладкой",
      price: "1200 сом",
      duration: "45 мин"
    },
    {
      id: 2,
      name: "Стрижка бороды",
      description: "Оформление бороды с использованием опасной бритвы и горячего компресса",
      price: "800 сом",
      duration: "30 мин"
    },
    {
      id: 3,
      name: "Комплекс (Стрижка + Борода)",
      description: "Полный комплекс услуг для создания идеального образа",
      price: "1800 сом",
      duration: "1 ч 15 мин"
    },
    {
      id: 4,
      name: "Детская стрижка",
      description: "Стильная стрижка для мальчиков до 12 лет",
      price: "800 сом",
      duration: "30 мин"
    },
    {
      id: 5,
      name: "Камуфляж седины",
      description: "Естественное тонирование седых волос",
      price: "1000 сом",
      duration: "30 мин"
    },
    {
      id: 6,
      name: "Королевское бритье",
      description: "Традиционное влажное бритье с распариванием",
      price: "1200 сом",
      duration: "45 мин"
    }
  ];

  return (
    <section id="services" className="py-24 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
            {t.services.title}
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-dark border border-gray-light p-8 hover:border-gold transition-colors duration-300 group cursor-pointer"
              onClick={() => setBookingModalOpen(true)}
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-serif font-bold text-white group-hover:text-gold transition-colors">
                  {service.name}
                </h3>
                <span className="text-gold font-bold">{service.price}</span>
              </div>
              <p className="text-gray-400 mb-6 text-sm line-clamp-2">
                {service.description}
              </p>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500">{service.duration}</span>
                <span className="text-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Записаться →
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
