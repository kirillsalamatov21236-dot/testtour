import React from 'react';

const Masters = () => {
    const masters = [
        {
            name: 'Ирина',
            experience: 'В туризме с 2010 года',
            description: 'Лично проверила отельную базу премиум-сегмента в 17 странах. Решает невыполнимые задачи: организовала выход в морской круиз за 10 дней до отплытия с нестандартными документами и добилась бесплатного повышения категории каюты для клиентов.',
            specialization: 'Премиум-отели Египта и Турции, сложные морские круизы',
            image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
        },
        {
            name: 'Алексей',
            experience: 'Более 500 поездок ежегодно',
            description: 'Организует сотни поездок ежегодно, подбирая варианты строго в обозначенный бюджет без попыток «накинуть» сверху. Контролирует каждый этап: от статуса рейса до качества уборки при заселении, оставаясь на связи с туристами 24/7.',
            specialization: 'Индивидуальный подбор курортов для взыскательных семей, Азия и Ближний Восток',
            image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
        },
        {
            name: 'Наталья',
            experience: 'Эксперт-навигатор',
            description: 'Эксперт с огромным стажем работы, безупречно ориентирующийся в нюансах курортов. Выстраивает сложнейшие гранд-туры с несколькими перелетами (например, Шанхай — Сучжоу — Сиань — Пекин — Гонконг) и оформляет визы любой категории без отказов.',
            specialization: 'Экзотика, оздоровительные курорты Китая, Таиланд',
            image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
        }
    ];

    return (
        <section className="py-24 bg-light">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-dark mb-6">Ваши личные адвокаты отдыха</h2>
                    <p className="text-lg text-gray-600 font-sans">
                        Мы не просто менеджеры на проценте. Мы защищаем ваши интересы перед туроператорами и отелями по всему миру.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {masters.map((master, index) => (
                        <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg border-t-4 border-primary hover:-translate-y-2 transition-transform duration-300">
                            <div className="relative pt-[100%]">
                                <img src={master.image} alt={master.name} className="absolute inset-0 w-full h-full object-cover" />
                                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                                    <h3 className="text-2xl font-serif font-bold text-white mb-1">{master.name}</h3>
                                    <p className="text-primary font-medium text-sm">{master.experience}</p>
                                </div>
                            </div>
                            <div className="p-8">
                                <p className="text-gray-600 font-sans mb-6 text-sm leading-relaxed border-b border-gray-100 pb-6 min-h-[140px]">
                                    {master.description}
                                </p>
                                <div>
                                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Специализация</h4>
                                    <p className="text-dark font-medium text-sm leading-snug">
                                        {master.specialization}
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

export default Masters;
