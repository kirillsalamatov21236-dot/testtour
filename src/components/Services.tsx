import React from 'react';

const Services = () => {
    return (
        <section className="py-24 bg-white" id="services">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">

                {/* Block 1: Real Photos / No Lottery */}
                <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16 mb-24">
                    <div className="w-full lg:w-5/12">
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                            <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Реальный номер отеля" className="w-full h-auto object-cover" />
                        </div>
                    </div>
                    <div className="w-full lg:w-7/12 space-y-6">
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-dark leading-tight">
                            Устали играть в лотерею, где за ваши деньги продают плесень и скудное меню?
                        </h2>
                        <div className="w-20 h-1 bg-primary rounded-full"></div>
                        <p className="text-gray-600 font-sans text-lg leading-relaxed">
                            <strong className="text-dark font-semibold">95% снимков на сайтах агрегаторов сделаны 5–10 лет назад.</strong> Мы отсекаем этот объем.
                        </p>
                        <p className="text-gray-600 font-sans text-lg leading-relaxed">
                            Вы получаете выборку из 5% отелей, где в последние 2 года прошел реновацию номерной фонд, а концепция «всё включено» исключает вчерашнюю еду.
                        </p>
                        <div className="flex items-start bg-red-50 p-4 rounded-xl border border-red-100">
                            <svg className="w-6 h-6 text-red-500 mt-0.5 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                            <p className="text-red-900 font-sans text-sm font-medium">Никаких «горящих» туров из отказных блоков с неработающими кондиционерами и сломанными понтонами.</p>
                        </div>
                    </div>
                </div>

                {/* Block 2: No Hidden Taxes (Pricing) */}
                <div className="flex flex-col lg:flex-row-reverse items-center gap-10 lg:gap-16 mb-24">
                    <div className="w-full lg:w-5/12">
                        <div className="bg-dark text-white rounded-3xl p-8 lg:p-10 shadow-2xl relative overflow-hidden">
                            <div className="absolute -right-10 -top-10 w-40 h-40 bg-primary opacity-20 rounded-full blur-3xl"></div>
                            <h3 className="text-2xl font-serif font-bold mb-6">В чек уже включены:</h3>
                            <ul className="space-y-4 font-sans list-none p-0 m-0">
                                <li className="flex items-start gap-4">
                                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <svg className="w-3.5 h-3.5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                    <span>Прямой перелет с багажом от 20 кг.</span>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <svg className="w-3.5 h-3.5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                    <span>Все топливные сборы и аэропортовые таксы.</span>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <svg className="w-3.5 h-3.5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                    <span>Групповой или индивидуальный трансфер.</span>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <svg className="w-3.5 h-3.5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                    <span>Расширенная медицинская страховка.</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="w-full lg:w-7/12 space-y-6">
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-dark leading-tight">
                            Опасаетесь, что после оплаты всплывут топливные сборы и скрытые налоги?
                        </h2>
                        <div className="w-20 h-1 bg-primary rounded-full"></div>
                        <p className="text-gray-600 font-sans text-lg leading-relaxed">
                            Мы фиксируем финальную стоимость в рублях до подписания договора.
                        </p>
                        <div className="bg-yellow-50 border-l-4 border-primary p-6 rounded-r-xl">
                            <p className="text-lg font-medium text-dark leading-relaxed">
                                Вы не доплачиваете <span className="underline decoration-primary decoration-2 underline-offset-4">ни рубля</span> сверх суммы, указанной в документе. Никаких доплат «за номер получше» на стойке регистрации.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Block 3: Why Agent? vs Aggregator */}
                <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
                    <div className="w-full lg:w-5/12">
                        <div className="relative rounded-2xl overflow-hidden shadow-sm border border-gray-100 bg-gray-50 p-8 flex flex-col justify-center h-full min-h-[300px]">
                            <div className="text-center">
                                <span className="block text-5xl font-bold text-dark mb-2">-5–7%</span>
                                <span className="block text-gray-500 font-medium">от цены booking-платформ</span>
                            </div>
                            <p className="mt-8 text-sm text-center text-gray-400">Благодаря прямым закрытым контрактам и доступу к B2B-системам</p>
                        </div>
                    </div>
                    <div className="w-full lg:w-7/12 space-y-6">
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-dark leading-tight">
                            Зачем бронировать через агента, если в агрегаторе тур на 8 000 дешевле?
                        </h2>
                        <div className="w-20 h-1 bg-primary rounded-full"></div>
                        <p className="text-gray-600 font-sans text-lg leading-relaxed">
                            <strong className="text-dark font-semibold">Наша работа ничего вам не стоит.</strong> Мы получаем комиссию от отелей и авиакомпаний, а не от туриста.
                        </p>
                        <p className="text-gray-600 font-sans text-lg leading-relaxed">
                            Вы не переплачиваете, но получаете личного аудитора, который проверит каждую букву в договоре и статус отеля.
                        </p>
                        <div className="mt-8">
                            <a href="#lead-form" className="text-dark hover:text-primary-hover font-bold inline-flex items-center gap-2 uppercase tracking-wider text-sm">
                                Рассчитать тур с агентом
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Services;
