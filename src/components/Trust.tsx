import React from 'react';

const Trust = () => {
    const features = [
        {
            title: '14 лет аудита курортов',
            description: 'Лично проинспектировали отели в 17 странах с 2010 года, чтобы ваши 150 000+ рублей не улетели на ветер из-за грязного пляжа или плохой еды.',
            icon: (
                <svg fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-8 h-8 text-primary">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l4.58-4.58a.75.75 0 00-1.06-1.06l-4.05 4.05-1.55-1.55a.75.75 0 00-1.06 1.06l2.08 2.08z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12A9 9 0 113 12a9 9 0 0118 0z" />
                </svg>
            )
        },
        {
            title: 'Тройная защита ваших денег',
            description: 'Работаем только с крупными туроператорами из реестра «Турпомощи», страхуем туры от невыезда и фиксируем итоговую цену без скрытых комиссий.',
            icon: (
                <svg fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-8 h-8 text-primary">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 2.25v1.5m0 16.5v1.5M4.93 4.93l1.06 1.06m12.02 12.02l1.06 1.06M2.25 12h1.5m16.5 0h1.5M4.93 19.07l1.06-1.06m12.02-12.02l1.06-1.06" />
                </svg>
            )
        },
        {
            title: 'Решение проблем за 20 минут',
            description: 'Остаемся на связи 24/7 во время вашей поездки: если трансфер задерживается или номер не соответствует брони, мы решаем это с принимающей стороной, пока вы пьете кофе.',
            icon: (
                <svg fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-8 h-8 text-primary">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            )
        }
    ];

    return (
        <section className="py-20 bg-light">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
                    {features.map((feature, index) => (
                        <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col items-center text-center">
                            <div className="bg-primary/10 p-4 rounded-full mb-6">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-serif font-bold text-dark mb-4">{feature.title}</h3>
                            <p className="text-gray-600 font-sans leading-relaxed">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Trust;
