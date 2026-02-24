import React from 'react';

const Services = () => {
    const services = [
        {
            title: 'Боитесь «уставших» номеров?',
            subtitle: 'Только реновированные 5* без сюрпризов',
            description: 'Мы отбраковываем отели, которые не обновляли фонд более 3 лет или снизили качество питания в концепции «всё включено». Предоставляем реальные видео с территории до оплаты. Гарантируем, что на месте с вас не потребуют доплату за номер, который вы уже оплатили.',
            image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        },
        {
            title: 'Опасаетесь ошибок в документах?',
            subtitle: 'Бесшовная логистика с двойным контролем',
            description: 'Наши специалисты вычитывают каждый билет и ваучер за 5 дней до вылета, исключая технические сбои агрегаторов, из-за которых туристов не сажают на рейс. Заказываем индивидуальные трансферы: водитель ждет вас с табличкой, а не вы ищете автобус часами после долгого перелета.',
            image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            reverse: true
        },
        {
            title: 'Переживаете за скрытые налоги?',
            subtitle: 'Полная расшифровка бюджета',
            description: 'Вам не придется доплачивать 5-10 тысяч рублей сверху «непонятно за что». В наш договор уже включены топливные сборы, трансфер и базовая страховка. Мы заранее предупреждаем о точных суммах туристических налогов в стране пребывания, чтобы вы не остались без наличных на ресепшене.',
            image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        }
    ];

    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-dark mb-6">Ваш личный аудитор в мире туризма</h2>
                    <p className="text-lg text-gray-600 font-sans">
                        Мы не просто бронируем туры. Мы защищаем ваши интересы и деньги от недобросовестных отелей и скрытых комиссий.
                    </p>
                </div>

                <div className="space-y-20 lg:space-y-24">
                    {services.map((service, index) => (
                        <div key={index} className={`flex flex-col ${service.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-10 lg:gap-16`}>
                            <div className="w-full lg:w-1/2">
                                <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                                    <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/0 transition-colors duration-500 z-10 pointer-events-none"></div>
                                    <img src={service.image} alt={service.subtitle} className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-105" />
                                </div>
                            </div>

                            <div className="w-full lg:w-1/2 space-y-6">
                                <div className="inline-block bg-primary/10 text-yellow-700 font-bold px-4 py-1.5 rounded-full text-sm uppercase tracking-wide">
                                    {service.title}
                                </div>
                                <h3 className="text-2xl md:text-3xl font-serif font-bold text-dark">{service.subtitle}</h3>
                                <p className="text-gray-600 font-sans text-lg leading-relaxed">
                                    {service.description}
                                </p>

                                <ul className="space-y-3 pt-4 border-t border-gray-100">
                                    <li className="flex items-start text-dark gap-3">
                                        <svg className="w-6 h-6 text-primary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                        </svg>
                                        <span>Гарантированная безопасность</span>
                                    </li>
                                    <li className="flex items-start text-dark gap-3">
                                        <svg className="w-6 h-6 text-primary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                        </svg>
                                        <span>Прозрачность на каждом этапе</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
