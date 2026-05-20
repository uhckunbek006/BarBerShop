import React from 'react';
import Link from 'next/link';
import { Scissors,   MapPin, Phone, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-dark border-t border-gray-light pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Scissors className="text-gold h-8 w-8" />
              <span className="text-2xl font-serif font-bold text-white tracking-wider">
                BARBER<span className="text-gold">SHOP</span>
              </span>
            </div>
            <p className="text-gray-400 mb-6">
              Премиальный мужской салон. Мы создаем стиль, подчеркивающий вашу индивидуальность.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-gold transition-colors">
                {/* <Instagram className="h-6 w-6" /> */}Instagram
              </a>
              <a href="#" className="text-gray-400 hover:text-gold transition-colors">
                {/* <Facebook className="h-6 w-6" /> */}Facebook
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-serif font-bold text-white mb-6 uppercase tracking-wider">Контакты</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                <span>г. Бишкек, ул. Токтогула, 125/1</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Phone className="h-5 w-5 text-gold shrink-0" />
                <span>+996 555 123 456</span>
              </li>
              <li className="flex items-start gap-3 text-gray-400">
                <Clock className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                <span>Пн-Вс: 10:00 - 22:00<br/>Без выходных</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-serif font-bold text-white mb-6 uppercase tracking-wider">Навигация</h3>
            <ul className="space-y-3">
              <li><Link href="#services" className="text-gray-400 hover:text-gold transition-colors">Услуги</Link></li>
              <li><Link href="#masters" className="text-gray-400 hover:text-gold transition-colors">Мастера</Link></li>
              <li><Link href="#gallery" className="text-gray-400 hover:text-gold transition-colors">Галерея</Link></li>
              <li><Link href="#booking" className="text-gray-400 hover:text-gold transition-colors">Онлайн запись</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-serif font-bold text-white mb-6 uppercase tracking-wider">Рассылка</h3>
            <p className="text-gray-400 mb-4">Подпишитесь на наши новости и акции</p>
            <form className="flex gap-2">
              <input 
                type="email" 
                placeholder="Ваш Email" 
                className="bg-gray-dark border border-gray-light text-white px-4 py-2 rounded focus:outline-none focus:border-gold w-full"
              />
              <button 
                type="submit" 
                className="bg-gold hover:bg-gold-hover text-darker px-4 py-2 rounded font-bold transition-colors"
              >
                ОК
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-gray-light pt-8 text-center md:flex md:justify-between md:text-left">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Premium Barbershop. Все права защищены.
          </p>
          <div className="mt-4 md:mt-0 space-x-4 text-sm text-gray-500">
            <a href="#" className="hover:text-gold transition-colors">Политика конфиденциальности</a>
            <a href="#" className="hover:text-gold transition-colors">Условия использования</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
