"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Scissors } from 'lucide-react';
import { useTranslation } from '../i18n/useTranslation';
import { useStore } from '../store/useStore';
import { Language } from '../i18n/dictionaries';

export default function Navbar() {
  const { t, language } = useTranslation();
  const { setLanguage, setAuthModalOpen, user, setUser } = useStore();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLanguage(e.target.value as Language);
  };

  const navLinks = [
    { name: t.nav.services, href: '#services' },
    { name: t.nav.masters, href: '#masters' },
    { name: t.nav.gallery, href: '#gallery' },
    { name: t.nav.contacts, href: '#contacts' },
  ];

  return (
    <nav className="fixed w-full z-50 bg-darker/90 backdrop-blur-md border-b border-gray-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0 flex items-center gap-2">
            <Scissors className="text-gold h-8 w-8" />
            <Link href="/" className="text-2xl font-serif font-bold text-white tracking-wider">
              BARBER<span className="text-gold">SHOP</span>
            </Link>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-gray-300 hover:text-gold transition-colors duration-300 px-3 py-2 rounded-md text-sm font-medium uppercase tracking-wider"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <select
              value={language}
              onChange={handleLanguageChange}
              className="bg-transparent text-gray-300 border border-gray-light rounded-md py-1 px-2 focus:outline-none focus:border-gold cursor-pointer"
            >
              <option value="ru" className="bg-darker">RU</option>
              <option value="kg" className="bg-darker">KG</option>
              <option value="en" className="bg-darker">EN</option>
            </select>

            {user ? (
              <div className="flex items-center gap-4">
                <span className="text-gray-300 text-sm">{user.name}</span>
                <button
                  onClick={() => setUser(null)}
                  className="text-sm font-medium text-gray-400 hover:text-white transition-colors duration-300"
                >
                  {t.auth.logout || 'Выйти'}
                </button>
              </div>
            ) : (
              <button
                onClick={() => setAuthModalOpen(true)}
                className="text-sm font-medium text-gold hover:text-white transition-colors duration-300"
              >
                {t.auth.login}
              </button>
            )}
          </div>

          <div className="-mr-2 flex md:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-dark focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-darker border-b border-gray-light">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-gray-300 hover:text-gold block px-3 py-2 rounded-md text-base font-medium uppercase tracking-wider"
                onClick={toggleMenu}
              >
                {link.name}
              </Link>
            ))}
            <div className="flex items-center justify-between px-3 py-4 border-t border-gray-light mt-4">
              <select
                value={language}
                onChange={handleLanguageChange}
                className="bg-transparent text-gray-300 border border-gray-light rounded-md py-1 px-2 focus:outline-none focus:border-gold"
              >
                <option value="ru" className="bg-darker">RU</option>
                <option value="kg" className="bg-darker">KG</option>
                <option value="en" className="bg-darker">EN</option>
              </select>

              {user ? (
                <div className="flex items-center gap-4">
                  <span className="text-gray-300 text-sm">{user.name}</span>
                  <button
                    onClick={() => { setUser(null); toggleMenu(); }}
                    className="text-sm font-medium text-gray-400 hover:text-white transition-colors duration-300"
                  >
                    {t.auth.logout || 'Выйти'}
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => { setAuthModalOpen(true); toggleMenu(); }}
                  className="text-gold hover:text-white font-medium"
                >
                  {t.auth.login}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}