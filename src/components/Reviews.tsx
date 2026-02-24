import React from 'react';

const Reviews = () => {
    const reviews = [
        {
            name: 'Наталья П.',
            text: '«Мне нужно было приобрести круиз за полдня, причем до выхода в море оставалось дней десять! Документы были нестандартные, боялись, что нас вообще не посадят на лайнер. Ирина все оперативно выяснила, получила подтверждение посадки, и вишенка на торте — нам бесплатно апгрейдили каюту! Фантастика, никаких скрытых проблем».',
            master: 'Ирина',
        },
        {
            name: 'Татьяна Юрьевна',
            text: '«Раньше всегда переживала, что агенты впарят то, что подороже. Но Алексей подобрал отель строго под наши хотелки и бюджет, без скрытых комиссий. Поразило, что он был на связи весь отпуск — узнавал, как долетели, не грязный ли номер, как разместили. Отдых прошел без единой нервотрепки».',
            master: 'Алексей',
        },
        {
            name: 'Павел Г.',
            text: '«Покупали тур в Китай, летели с опаской, что на фото одно, а по факту дадут «эконом». Но Наталья посоветовала Palm Beach 4* на первой береговой, и реальность совпала на 100%. Рядом отличные термальные комплексы, восстановили здоровье. Документы прислали вовремя, трансфер ждал в аэропорту. Отлично сработали!».',
            master: 'Наталья',
        }
    ];

    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-dark mb-6">Жизненные истории без прикрас</h2>
                    <p className="text-lg text-gray-600 font-sans">
                        Мы не публикуем фальшивые отзывы из интернета. Это реальные ситуации, когда наша педантичность спасла отпуск клиентов.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {reviews.map((review, index) => (
                        <div key={index} className="bg-gray-50 p-8 rounded-2xl relative">
                            <svg className="absolute top-6 left-6 w-10 h-10 text-primary opacity-20" fill="currentColor" viewBox="0 0 32 32" aria-hidden="true">
                                <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.896 3.456-8.352 9.12-8.352 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
                            </svg>
                            <p className="text-gray-700 font-sans italic relative z-10 pt-8 pb-6 leading-relaxed">
                                {review.text}
                            </p>
                            <div className="flex items-center gap-4 mt-auto pt-4 border-t border-gray-200">
                                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-dark font-bold font-sans text-xl">
                                    {review.name.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="text-dark font-bold font-sans">{review.name}</h4>
                                    <p className="text-gray-500 text-sm font-sans flex items-center gap-1.5 mt-0.5">
                                        <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        Работал(а) с: <span className="font-semibold">{review.master}</span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Reviews;
