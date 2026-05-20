"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useTranslation } from '../i18n/useTranslation';
import { useStore } from '../store/useStore';
import { GoogleLogin, GoogleOAuthProvider } from '@react-oauth/google';

export default function AuthModal() {
  const { t } = useTranslation();
  const { isAuthModalOpen, setAuthModalOpen, setUser } = useStore();
  const [isLogin, setIsLogin] = useState(true);

  if (!isAuthModalOpen) return null;

  const handleGoogleSuccess = async (credentialResponse: any) => {
    // Here we would send the token to our backend
    console.log("Google token:", credentialResponse.credential);
    // const res = await axios.post('/api/auth/google', { token: credentialResponse.credential });
    
    // Mock user for now
    setUser({ name: "Google User", role: "CLIENT" });
    setAuthModalOpen(false);
  };

  return (
    <AnimatePresence>
      {isAuthModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-darker border border-gray-light rounded-xl shadow-2xl w-full max-w-md overflow-hidden relative"
          >
            <button
              onClick={() => setAuthModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="p-8">
              <h2 className="text-2xl font-serif font-bold text-white mb-6 text-center">
                {isLogin ? t.auth.login : t.auth.register}
              </h2>

              <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "YOUR_GOOGLE_CLIENT_ID"}>
                <div className="mb-6 flex justify-center">
                  <GoogleLogin
                    onSuccess={handleGoogleSuccess}
                    onError={() => {
                      console.log('Login Failed');
                    }}
                    theme="filled_black"
                    shape="rectangular"
                    text={isLogin ? "signin_with" : "signup_with"}
                  />
                </div>
              </GoogleOAuthProvider>

              <div className="flex items-center my-6">
                <div className="flex-grow border-t border-gray-light"></div>
                <span className="px-4 text-gray-400 text-sm">или</span>
                <div className="flex-grow border-t border-gray-light"></div>
              </div>

              <form className="space-y-4" onSubmit={(e) => {
                e.preventDefault();
                // Mock login for now
                setUser({ name: isLogin ? "Тестовый Клиент" : "Новый Клиент", role: "CLIENT" });
                setAuthModalOpen(false);
              }}>
                {!isLogin && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-1">Имя</label>
                      <input
                        type="text"
                        required={!isLogin}
                        className="w-full bg-dark border border-gray-light text-white px-4 py-2 rounded focus:outline-none focus:border-gold transition-colors"
                        placeholder="Ваше имя"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-1">Телефон</label>
                      <input
                        type="tel"
                        required={!isLogin}
                        className="w-full bg-dark border border-gray-light text-white px-4 py-2 rounded focus:outline-none focus:border-gold transition-colors"
                        placeholder="+996 (___) __-__-__"
                      />
                    </div>
                  </>
                )}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    {isLogin ? "Email или Телефон" : "Email (необязательно)"}
                  </label>
                  <input
                    type="text"
                    required={isLogin}
                    className="w-full bg-dark border border-gray-light text-white px-4 py-2 rounded focus:outline-none focus:border-gold transition-colors"
                    placeholder={isLogin ? "name@example.com или +996..." : "name@example.com"}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Пароль</label>
                  <input
                    type="password"
                    required
                    className="w-full bg-dark border border-gray-light text-white px-4 py-2 rounded focus:outline-none focus:border-gold transition-colors"
                    placeholder="••••••••"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gold hover:bg-gold-hover text-darker font-bold py-3 rounded transition-colors mt-6"
                >
                  {isLogin ? t.auth.login : t.auth.register}
                </button>
              </form>

              <div className="mt-6 text-center text-sm text-gray-400">
                {isLogin ? "Нет аккаунта? " : "Уже есть аккаунт? "}
                <button
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-gold hover:text-white transition-colors"
                >
                  {isLogin ? "Зарегистрироваться" : "Войти"}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
