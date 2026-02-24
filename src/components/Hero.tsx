import React from 'react';

const Hero = () => {
    return (
        <section className="relative w-full min-h-[90vh] flex items-center justify-center bg-gray-900 overflow-hidden">
            {/* Background image overlay */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center opacity-60"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1540541338287-41700207dee6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80")' }}
            ></div>

            {/* Gradient overlay for text readability */}
            <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/60 to-black/20"></div>

            <div className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-8 text-center text-white max-w-4xl">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight mb-6">
                    Устали от фотошопа в каталогах?<br />
                    <span className="text-primary">Отдыхайте в лично проверенных 5*</span>
                </h1>

                <p className="text-lg md:text-xl font-sans mb-10 text-gray-200 leading-relaxed max-w-3xl mx-auto">
                    Отсеиваем 95% отелей с «уставшим» ремонтом и скрытыми доплатами. Вы получаете тур с фиксированной до копейки ценой в договоре и гарантией заселения в оплаченную категорию номера, а не в эконом.
                </p>

                <button className="bg-primary hover:bg-primary-hover text-dark font-sans font-bold text-lg px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center mx-auto gap-3">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path fillRule="evenodd" d="M12.026 2c-5.526 0-9.998 4.472-9.998 9.998 0 5.526 4.472 9.998 9.998 9.998 5.526 0 10.026-4.472 10.026-9.998.002-5.526-4.498-9.998-10.026-9.998zm3.621 14.814c-.16.452-.619.689-1.07.568-1.554-.417-3.036-1.293-4.22-2.476-1.185-1.185-2.06-2.667-2.477-4.22-.122-.451.115-.91.567-1.07l1.731-.464c.25-.067.51.042.646.265l1.096 1.758c.118.19.068.439-.115.57.001.001-1.037.74-.833 1.503.204.764 1.502-.834 1.502-.834.133-.183.38-.233.571-.114l1.758 1.095c.223.136.331.396.265.646l-.464 1.73z" clipRule="evenodd" />
                    </svg>
                    Получить 3 проверенных отеля в WhatsApp
                </button>
            </div>
        </section>
    );
};

export default Hero;
