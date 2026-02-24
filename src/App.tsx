import React from 'react';
import Hero from './components/Hero';
import Trust from './components/Trust';
import Services from './components/Services';
import Masters from './components/Masters';
import Reviews from './components/Reviews';
import FormSection from './components/FormSection';

function App() {
  return (
    <div className="min-h-screen bg-light font-sans text-dark flex flex-col">
      {/* Header */}
      <header className="fixed w-full z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo area */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center font-serif font-bold text-dark text-xl">
                T
              </div>
              <span className="font-serif font-bold text-xl tracking-wide">Travelata<span className="text-primary text-2xl leading-none">.</span></span>
            </div>
            {/* Contact / CTA */}
            <div className="hidden md:flex items-center gap-6">
              <div className="text-right">
                <p className="text-sm text-gray-500 font-sans">Мы на связи 24/7</p>
                <a href="tel:+78000000000" className="font-bold text-dark hover:text-primary transition-colors font-sans">8 (800) 000-00-00</a>
              </div>
              <button className="bg-dark hover:bg-gray-800 text-white px-5 py-2.5 rounded-lg font-medium transition-colors text-sm">
                Подобрать тур
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Sections */}
      <main className="flex-grow pt-20">
        <Hero />
        <Trust />
        <Services />
        <Masters />
        <Reviews />
        <FormSection />
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 border-t border-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2 space-y-4">
              <div className="flex items-center gap-2 text-white">
                <div className="w-8 h-8 bg-primary rounded text-dark flex items-center justify-center font-serif font-bold">
                  T
                </div>
                <span className="font-serif font-bold text-lg">Travelata<span className="text-primary">.</span></span>
              </div>
              <p className="text-sm max-w-sm">
                Ваш адвокат и личный аудитор в мире туризма. Мы защищаем ваши интересы и деньги от скрытых доплат.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4 font-sans uppercase text-sm tracking-wider">Контакты</h4>
              <ul className="space-y-2 text-sm">
                <li>8 (800) 000-00-00</li>
                <li>hello@travelata.ru</li>
                <li>Москва, Пресненская наб., 12</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4 font-sans uppercase text-sm tracking-wider">Информация</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-primary transition-colors">О компании</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Политика конфиденциальности</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Договор оферты</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-xs">
            <p>&copy; {new Date().getFullYear()} Travelata. Все права защищены.</p>
            <p className="mt-2 md:mt-0">В реестре турагентов со статусом надежного партнера.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
