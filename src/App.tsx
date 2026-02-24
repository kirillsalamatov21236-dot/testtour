import React from 'react';
import Hero from './components/Hero';
import Trust from './components/Trust';
import Services from './components/Services';
import Masters from './components/Masters';
import Reviews from './components/Reviews';
import FormSection from './components/FormSection';
import HotTours from './components/HotTours';
import Quiz from './components/Quiz';
import ContactsMap from './components/ContactsMap';
import ManagerChat from './components/ManagerChat';

function App() {
  const scrollToForm = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const formEl = document.getElementById('lead-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-light font-sans text-dark flex flex-col scroll-smooth selection:bg-primary/30">
      {/* Header */}
      <header className="fixed w-full z-50 bg-white/90 backdrop-blur-xl shadow-sm border-b border-gray-100 transition-all">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo area */}
            <div className="flex items-center gap-2 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center font-serif font-bold text-dark text-xl shadow-inner group-hover:shadow-[0_0_15px_rgba(255,204,0,0.5)] transition-shadow">
                T
              </div>
              <span className="font-serif font-bold text-xl tracking-wide group-hover:text-amber-600 transition-colors">Travelata<span className="text-primary text-2xl leading-none">.</span></span>
            </div>
            {/* Contact / CTA */}
            <div className="hidden md:flex items-center gap-8">
              <nav className="hidden lg:flex gap-6 text-sm font-semibold font-sans text-gray-600">
                <a href="#hot-tours" className="hover:text-primary transition-colors flex items-center gap-1"><span className="text-red-500">🔥</span> Горящие</a>
                <a href="#services" className="hover:text-primary transition-colors">Как мы работаем</a>
                <a href="#trust" className="hover:text-primary transition-colors">Гарантии</a>
                <a href="#masters" className="hover:text-primary transition-colors">Об агентах</a>
              </nav>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-xs tracking-wider uppercase text-gray-400 font-sans font-bold">На связи 24/7</p>
                  <a href="tel:+78000000000" className="font-bold text-dark hover:text-primary transition-colors font-sans whitespace-nowrap">8 (800) 000-00-00</a>
                </div>
                <a
                  href="#lead-form"
                  onClick={scrollToForm}
                  className="bg-dark hover:bg-gray-800 text-white px-6 py-3 rounded-full font-bold transition-all text-sm transform hover:scale-105 shadow-md hover:shadow-xl border border-transparent"
                >
                  Подобрать тур
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Sections */}
      <main className="flex-grow pt-20">
        <Hero />
        <HotTours />
        <Services />
        <Quiz />
        <Masters />
        <Trust />
        <Reviews />
        <ContactsMap />
        <FormSection />
      </main>

      {/* Floating Elements */}
      <ManagerChat />

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-16 border-t-[8px] border-primary relative overflow-hidden">
        { /* Top subtle gradient */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2 space-y-6">
              <div className="flex items-center gap-2 text-white">
                <div className="w-10 h-10 bg-primary rounded-xl text-dark flex items-center justify-center font-serif font-bold shadow-inner">
                  T
                </div>
                <span className="font-serif font-bold text-2xl">Travelata<span className="text-primary">.</span></span>
              </div>
              <p className="text-sm max-w-sm leading-relaxed font-sans text-gray-400">
                Ваш адвокат и личный аудитор в мире туризма. Мы защищаем ваши интересы и деньги от скрытых доплат.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6 font-sans uppercase text-xs tracking-widest">Контакты</h4>
              <ul className="space-y-4 text-sm font-sans">
                <li><a href="tel:+78000000000" className="hover:text-white transition-colors">8 (800) 000-00-00</a></li>
                <li><a href="mailto:hello@travelata.ru" className="hover:text-white transition-colors">hello@travelata.ru</a></li>
                <li className="text-gray-500">Москва, Пресненская наб., 12</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6 font-sans uppercase text-xs tracking-widest">Информация</h4>
              <ul className="space-y-4 text-sm font-sans">
                <li><a href="#services" className="hover:text-white transition-colors">Как мы работаем</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Политика конфиденциальности</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Договор комиссии</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-xs font-sans">
            <p>&copy; {new Date().getFullYear()} Travelata. Все права защищены.</p>
            <p className="mt-4 md:mt-0 flex items-center gap-2 text-gray-300">
              <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 1.944A11.954 11.954 0 012.166 5C2.056 5.649 2 6.319 2 7c0 5.225 3.34 9.67 8 11.317C14.66 16.67 18 12.225 18 7c0-.682-.057-1.35-.166-2.001A11.954 11.954 0 0110 1.944zM11 14a1 1 0 11-2 0 1 1 0 012 0zm0-7a1 1 0 10-2 0v3a1 1 0 102 0V7z" clipRule="evenodd" />
              </svg>
              Юридически защищенные сделки
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
