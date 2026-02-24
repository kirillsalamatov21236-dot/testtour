import React from 'react';

const FormSection = () => {
    return (
        <section className="py-24 bg-dark relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl"></div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl relative z-10">
                <div className="bg-white rounded-3xl p-8 md:p-14 shadow-2xl flex flex-col md:flex-row gap-12 items-center">

                    <div className="w-full md:w-1/2">
                        <h2 className="text-3xl lg:text-4xl font-serif font-bold text-dark mb-6 leading-tight">
                            Боитесь, что вас засыплют спамом и начнут навязывать дорогие туры?
                        </h2>
                        <p className="text-gray-600 font-sans text-lg mb-8 leading-relaxed">
                            Оставьте параметры поездки, и мы пришлем 3 проверенных варианта строго под ваш бюджет в WhatsApp — <span className="font-semibold text-dark">без лишних звонков и агрессивных продаж.</span>
                        </p>
                        <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl border border-gray-100 mb-8 md:mb-0">
                            <svg className="w-8 h-8 text-primary flex-shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                            <p className="font-sans text-sm text-gray-700">
                                Отправка заявки ни к чему вас не обязывает: вы просто увидите честные цены без скрытых наценок.
                            </p>
                        </div>
                    </div>

                    <div className="w-full md:w-1/2">
                        <form className="space-y-5 bg-gray-50 p-6 sm:p-8 rounded-2xl border border-gray-100">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2 font-sans">Куда хотите полететь? (или "Не знаю")</label>
                                <input
                                    type="text"
                                    placeholder="Например: Турция или Египет"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                                />
                            </div>
                            <div className="flex gap-4">
                                <div className="w-1/2">
                                    <label className="block text-sm font-medium text-gray-700 mb-2 font-sans">Бюджет от</label>
                                    <input
                                        type="text"
                                        placeholder="150 000 ₽"
                                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                                    />
                                </div>
                                <div className="w-1/2">
                                    <label className="block text-sm font-medium text-gray-700 mb-2 font-sans">Состав</label>
                                    <input
                                        type="text"
                                        placeholder="2 взр + 1 реб"
                                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2 font-sans">Ваш WhatsApp (для вариантов)</label>
                                <input
                                    type="tel"
                                    placeholder="+7 (999) 000-00-00"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                                />
                            </div>
                            <button
                                type="button"
                                className="w-full bg-primary hover:bg-primary-hover text-dark font-sans font-bold text-lg px-6 py-4 rounded-xl transition-all duration-300 transform hover:scale-[1.02] mt-4 flex justify-center items-center gap-2 shadow-md"
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                </svg>
                                Получить честную подборку
                            </button>
                            <p className="text-xs text-center text-gray-400 mt-4 font-sans">
                                Нажимая на кнопку, вы соглашаетесь с политикой конфиденциальности.
                            </p>
                        </form>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default FormSection;
