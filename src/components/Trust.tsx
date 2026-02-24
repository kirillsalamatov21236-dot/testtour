import React from 'react';

const Trust = () => {
    return (
        <section className="py-24 bg-light overflow-hidden relative" id="trust">
            {/* Decorative blobs */}
            <div className="absolute top-0 right-0 -mr-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">

                {/* Support 24/7 */}
                <div className="mb-24">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-dark mb-6 leading-tight">
                            Страшно остаться один на один с равнодушным гидом и задержанным рейсом?
                        </h2>
                        <div className="w-20 h-1 bg-primary left-1/2 -ml-10 rounded-full mb-6 mx-auto relative"></div>
                        <p className="text-lg text-gray-600 font-sans">
                            С момента вашей посадки в самолет и до возвращения домой мы на связи <span className="font-bold text-dark">24/7</span>.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-start hover:shadow-md transition-shadow">
                            <div className="bg-yellow-50 p-4 rounded-full mb-6">
                                <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-serif font-bold text-dark mb-4">Трансфер задерживается более чем на 15 минут?</h3>
                            <p className="text-gray-600 font-sans leading-relaxed">
                                Вы пишете нам, мы связываемся с принимающей стороной напрямую. Вопрос решается моментально.
                            </p>
                        </div>

                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-start hover:shadow-md transition-shadow">
                            <div className="bg-yellow-50 p-4 rounded-full mb-6">
                                <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-serif font-bold text-dark mb-4">Дали номер с видом на стройку вместо моря?</h3>
                            <p className="text-gray-600 font-sans leading-relaxed">
                                Решаем вопрос с заменой на ресепшене за 20 минут через наших локальных партнеров.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Protection & Insurance */}
                <div className="bg-white rounded-3xl p-8 lg:p-14 shadow-xl border border-gray-100 mb-24">
                    <div className="max-w-3xl mb-12">
                        <h2 className="text-3xl font-serif font-bold text-dark mb-6">
                            А вдруг туроператор обанкротится и тур сорвется за день до вылета?
                        </h2>
                        <p className="text-lg text-gray-600 font-sans">
                            Ваши деньги защищены юридически и финансово.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        <div>
                            <h4 className="text-xl font-bold font-serif text-dark mb-3 flex items-center gap-3">
                                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-dark text-white text-sm">1</span>
                                Жесткий фильтр партнеров
                            </h4>
                            <p className="text-gray-600 font-sans text-sm leading-relaxed">
                                Работаем только с 12 туроператорами, состоящими в реестре «Турпомощь» с уставным капиталом от 50 млн рублей.
                            </p>
                        </div>
                        <div>
                            <h4 className="text-xl font-bold font-serif text-dark mb-3 flex items-center gap-3">
                                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-dark text-white text-sm">2</span>
                                Защита от форс-мажоров
                            </h4>
                            <p className="text-gray-600 font-sans text-sm leading-relaxed">
                                Оформляем страховку от невыезда — возврат 100% суммы при внезапной болезни или отказе в визе.
                            </p>
                        </div>
                        <div>
                            <h4 className="text-xl font-bold font-serif text-dark mb-3 flex items-center gap-3">
                                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-dark text-white text-sm">3</span>
                                Двойной контроль
                            </h4>
                            <p className="text-gray-600 font-sans text-sm leading-relaxed">
                                Вычитываем билеты и ваучеры за 5 дней до вылета. Вы застрахованы от опечаток, из-за которых самостоятельных туристов не сажают на рейс.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Taxes & Hidden Fees Pre-travel */}
                <div className="text-center max-w-4xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-dark mb-6 leading-tight">
                        Боитесь приехать в отель и узнать о налоге в 100$, когда нет наличных?
                    </h2>
                    <div className="w-20 h-1 bg-primary rounded-full mx-auto mb-8"></div>
                    <p className="text-xl text-gray-600 font-sans mb-10">
                        За 3 дня до вылета вы получаете <span className="font-bold text-dark">персонализированный памятку по стране:</span>
                    </p>

                    <div className="flex flex-col md:flex-row justify-center gap-6">
                        <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 text-left flex-1">
                            <svg className="w-6 h-6 text-primary mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                            </svg>
                            <h4 className="font-bold text-dark mb-2">Налоги в отеле</h4>
                            <p className="text-sm text-gray-600">Точная сумма туристического налога в отеле (если он есть).</p>
                        </div>
                        <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 text-left flex-1">
                            <svg className="w-6 h-6 text-primary mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <h4 className="font-bold text-dark mb-2">Обмен валюты</h4>
                            <p className="text-sm text-gray-600">Инструкция: где выгодно и безопасно поменять валюту.</p>
                        </div>
                        <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 text-left flex-1">
                            <svg className="w-6 h-6 text-primary mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.906 14.142 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                            </svg>
                            <h4 className="font-bold text-dark mb-2">Связь и интернет</h4>
                            <p className="text-sm text-gray-600">Способы подключения местной связи и интернета без блокировок.</p>
                        </div>
                    </div>

                    <div className="mt-12 inline-block bg-primary/10 text-yellow-800 font-bold px-6 py-3 rounded-xl border border-primary/20">
                        Никаких непредвиденных расходов на месте.
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Trust;
