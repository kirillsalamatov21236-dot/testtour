import React from 'react';

const ContactsMap = () => {
    return (
        <section className="py-24 bg-white relative" id="contacts">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                <div className="mb-12 text-center md:text-left">
                    <h2 className="text-3xl md:text-5xl font-serif font-bold text-dark mb-4">Ждем вас в гости</h2>
                    <div className="w-20 h-1 bg-primary rounded-full mx-auto md:mx-0"></div>
                </div>

                <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 relative">

                    {/* Map Section */}
                    <div className="w-full lg:w-2/3 h-[500px] rounded-3xl overflow-hidden shadow-xl border border-gray-200 relative">
                        <iframe
                            src="https://yandex.ru/map-widget/v1/?ll=37.538561%2C55.749007&mode=search&oid=51453077114&ol=biz&z=17"
                            width="100%"
                            height="100%"
                            allowFullScreen={true}
                            className="absolute inset-0 border-0"
                            title="Yandex Map Travelata Office"
                        ></iframe>
                    </div>

                    {/* Contact Cards Section */}
                    <div className="w-full lg:w-1/3 flex flex-col justify-center space-y-6 lg:absolute lg:right-8 lg:top-1/2 lg:-translate-y-1/2 z-10 lg:w-[400px]">
                        <div className="bg-white/95 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-gray-100 transform transition-all duration-300 hover:scale-[1.02]">
                            <div className="bg-yellow-50 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                                <svg className="w-7 h-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold font-serif text-dark mb-2">Наш офис</h3>
                            <p className="text-gray-600 font-sans text-lg mb-4">г. Москва, Пресненская наб., 12</p>
                            <p className="text-sm font-sans tracking-wide text-gray-400 uppercase">Режим работы</p>
                            <p className="font-semibold text-dark font-sans">пн-вс: 10:00 – 21:00</p>
                        </div>

                        <div className="bg-dark text-white p-8 rounded-3xl shadow-2xl transform transition-all duration-300 hover:scale-[1.02] relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-2xl -mr-10 -mt-10"></div>
                            <div className="bg-gray-800 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 relative z-10">
                                <svg className="w-7 h-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold font-serif mb-2 relative z-10">Позвоните нам</h3>
                            <p className="text-gray-400 font-sans text-lg mb-6 relative z-10">Мы на связи 24/7</p>
                            <a href="tel:+78000000000" className="inline-block text-3xl font-black font-sans text-white hover:text-primary transition-colors relative z-10">
                                8 (800) 000-00-00
                            </a>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default ContactsMap;
