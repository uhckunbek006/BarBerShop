"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, Scissors, User } from 'lucide-react';
import { useTranslation } from '../i18n/useTranslation';
import { useStore } from '../store/useStore';

export default function BookingModal() {
  const { t } = useTranslation();
  const { isBookingModalOpen, setBookingModalOpen } = useStore();
  
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState('');
  const [selectedMaster, setSelectedMaster] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  if (!isBookingModalOpen) return null;

  const handleClose = () => {
    setBookingModalOpen(false);
    // Reset state after animation
    setTimeout(() => {
      setStep(1);
      setSelectedService('');
      setSelectedMaster('');
      setSelectedDate('');
      setSelectedTime('');
    }, 300);
  };

  const services = [
    "Мужская стрижка", "Стрижка бороды", "Комплекс (Стрижка + Борода)", 
    "Детская стрижка", "Камуфляж седины", "Королевское бритье"
  ];

  const masters = ["Александр", "Данияр", "Максим"];
  const timeSlots = ["10:00", "11:00", "12:30", "14:00", "15:30", "17:00", "18:30", "20:00"];

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <h3 className="text-xl font-serif text-white mb-6 flex items-center gap-2">
              <Scissors className="text-gold w-5 h-5" />
              Выберите услугу
            </h3>
            <div className="space-y-3">
              {services.map(service => (
                <div 
                  key={service}
                  onClick={() => setSelectedService(service)}
                  className={`p-4 border rounded cursor-pointer transition-all duration-300 ${
                    selectedService === service ? 'border-gold bg-gold/10' : 'border-gray-light bg-dark hover:border-gold/50'
                  }`}
                >
                  <span className={selectedService === service ? 'text-gold font-medium' : 'text-gray-300'}>
                    {service}
                  </span>
                </div>
              ))}
            </div>
            <button 
              onClick={() => setStep(2)}
              disabled={!selectedService}
              className="w-full mt-8 bg-gold hover:bg-gold-hover disabled:bg-gray-light disabled:text-gray-500 disabled:cursor-not-allowed text-darker font-bold py-3 rounded transition-colors"
            >
              Далее
            </button>
          </motion.div>
        );
      case 2:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <h3 className="text-xl font-serif text-white mb-6 flex items-center gap-2">
              <User className="text-gold w-5 h-5" />
              Выберите мастера
            </h3>
            <div className="space-y-3">
              <div 
                  onClick={() => setSelectedMaster("Любой мастер")}
                  className={`p-4 border rounded cursor-pointer transition-all duration-300 ${
                    selectedMaster === "Любой мастер" ? 'border-gold bg-gold/10' : 'border-gray-light bg-dark hover:border-gold/50'
                  }`}
                >
                  <span className={selectedMaster === "Любой мастер" ? 'text-gold font-medium' : 'text-gray-300'}>
                    Любой свободный мастер
                  </span>
              </div>
              {masters.map(master => (
                <div 
                  key={master}
                  onClick={() => setSelectedMaster(master)}
                  className={`p-4 border rounded cursor-pointer transition-all duration-300 ${
                    selectedMaster === master ? 'border-gold bg-gold/10' : 'border-gray-light bg-dark hover:border-gold/50'
                  }`}
                >
                  <span className={selectedMaster === master ? 'text-gold font-medium' : 'text-gray-300'}>
                    {master}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex gap-4 mt-8">
              <button 
                onClick={() => setStep(1)}
                className="w-1/3 bg-dark border border-gray-light hover:border-gold text-white font-bold py-3 rounded transition-colors"
              >
                Назад
              </button>
              <button 
                onClick={() => setStep(3)}
                disabled={!selectedMaster}
                className="w-2/3 bg-gold hover:bg-gold-hover disabled:bg-gray-light disabled:text-gray-500 disabled:cursor-not-allowed text-darker font-bold py-3 rounded transition-colors"
              >
                Далее
              </button>
            </div>
          </motion.div>
        );
      case 3:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <h3 className="text-xl font-serif text-white mb-6 flex items-center gap-2">
              <Calendar className="text-gold w-5 h-5" />
              Дата и Время
            </h3>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-400 mb-2">Выберите дату</label>
              <input 
                type="date" 
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full bg-dark border border-gray-light text-white px-4 py-3 rounded focus:outline-none focus:border-gold transition-colors"
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
            
            {selectedDate && (
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2 flex items-center gap-2">
                  <Clock className="w-4 h-4" /> Доступное время
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {timeSlots.map(time => (
                    <div 
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`py-2 text-center text-sm border rounded cursor-pointer transition-all duration-300 ${
                        selectedTime === time ? 'border-gold bg-gold text-darker font-bold' : 'border-gray-light bg-dark text-gray-300 hover:border-gold/50'
                      }`}
                    >
                      {time}
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            <div className="flex gap-4 mt-8">
              <button 
                onClick={() => setStep(2)}
                className="w-1/3 bg-dark border border-gray-light hover:border-gold text-white font-bold py-3 rounded transition-colors"
              >
                Назад
              </button>
              <button 
                onClick={() => setStep(4)}
                disabled={!selectedDate || !selectedTime}
                className="w-2/3 bg-gold hover:bg-gold-hover disabled:bg-gray-light disabled:text-gray-500 disabled:cursor-not-allowed text-darker font-bold py-3 rounded transition-colors"
              >
                Далее
              </button>
            </div>
          </motion.div>
        );
      case 4:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <h3 className="text-xl font-serif text-white mb-6 text-center">
              Подтверждение
            </h3>
            
            <div className="bg-dark border border-gray-light rounded p-6 mb-8 space-y-4">
              <div className="flex justify-between border-b border-gray-light pb-2">
                <span className="text-gray-400">Услуга:</span>
                <span className="text-gold font-medium text-right ml-4">{selectedService}</span>
              </div>
              <div className="flex justify-between border-b border-gray-light pb-2">
                <span className="text-gray-400">Мастер:</span>
                <span className="text-white text-right ml-4">{selectedMaster}</span>
              </div>
              <div className="flex justify-between pb-2">
                <span className="text-gray-400">Дата и время:</span>
                <span className="text-white text-right ml-4">{selectedDate} в {selectedTime}</span>
              </div>
            </div>
            
            <div className="flex gap-4">
              <button 
                onClick={() => setStep(3)}
                className="w-1/3 bg-dark border border-gray-light hover:border-gold text-white font-bold py-3 rounded transition-colors"
              >
                Назад
              </button>
              <button 
                onClick={() => {
                  alert("Запись успешно создана! (Временная заглушка)");
                  handleClose();
                }}
                className="w-2/3 bg-gold hover:bg-gold-hover text-darker font-bold py-3 rounded transition-colors"
              >
                Подтвердить
              </button>
            </div>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <AnimatePresence>
      {isBookingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="bg-darker border border-gold/30 rounded-xl shadow-2xl w-full max-w-lg overflow-hidden relative"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gray-dark">
              <motion.div 
                className="h-full bg-gold"
                initial={{ width: `${(step - 1) * 25}%` }}
                animate={{ width: `${step * 25}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors z-10"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="p-8 md:p-10">
              <h2 className="text-3xl font-serif font-bold text-center text-white mb-2">
                Онлайн запись
              </h2>
              <p className="text-center text-gray-400 text-sm mb-8">Шаг {step} из 4</p>
              
              <AnimatePresence mode="wait">
                {renderStep()}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
