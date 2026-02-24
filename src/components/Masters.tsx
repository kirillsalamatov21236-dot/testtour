import React, { useState } from 'react';

const Masters = () => {
    const [activeExpert, setActiveExpert] = useState(1);

    const experts = [
        {
            id: 1,
            name: 'Ирина',
            role: 'Руководитель',
            img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
            quote: 'Я знаю, в каком отеле Египта персонал относится к русским туристам наравне с европейцами, а где в Турции вас не заставят ждать заселения в холле до 14:00.'
        },
        {
            id: 2,
            name: 'Анна',
            role: 'Азия & Экзотика',
            img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
            quote: 'Моя страсть — Мальдивы и Сейшелы. Я проверяю каждую виллу на приватность и качество домашнего рифа, чтобы ваш отдых был идеальным.'
        },
        {
            id: 3,
            name: 'Михаил',
            role: 'VIP Сегмент',
            img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
            quote: 'Организую премиум-отдых без сучка и задоринки. Вертолетные трансферы, закрытые виллы и консьерж-сервис 24/7 по всему миру.'
        },
    ];

    const currentExpert = experts.find(e => e.id === activeExpert) || experts[0];

    return (
        <section className="py-24 bg-dark text-white overflow-hidden relative" id="masters">
            {/* Background blur */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl relative z-10">
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">

                    {/* Left: Experts Stories UI */}
                    <div className="w-full lg:w-5/12 flex flex-col items-center lg:items-start">
                        <div className="flex gap-4 mb-10 overflow-x-auto pb-4 w-full justify-center lg:justify-start snap-x">
                            {experts.map((expert) => (
                                <div
                                    key={expert.id}
                                    onClick={() => setActiveExpert(expert.id)}
                                    className="flex flex-col items-center gap-2 cursor-pointer group snap-center shrink-0"
                                >
                                    {/* Story Avatar with Instagram-like gradient border */}
                                    <div className={`p-1 rounded-full transition-all duration-300 ${activeExpert === expert.id ? 'bg-gradient-to-tr from-[#ffcc00] to-[#ff4500] scale-110 shadow-lg' : 'bg-gray-700 hover:bg-gray-500 scale-100'}`}>
                                        <div className="bg-dark p-1.5 rounded-full">
                                            <div className="relative w-20 h-20 rounded-full overflow-hidden">
                                                <img
                                                    src={expert.img}
                                                    alt={expert.name}
                                                    className="w-full h-full object-cover"
                                                />
                                                {/* Play overlay to simulate video */}
                                                <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <svg className="w-8 h-8 text-white drop-shadow-md" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                                                    </svg>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <span className={`text-sm font-sans font-bold transition-colors ${activeExpert === expert.id ? 'text-white' : 'text-gray-400'}`}>
                                        {expert.name}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* Large active expert portrait */}
                        <div className="relative w-full max-w-[320px] mx-auto lg:mx-0 animate-fadeIn" key={currentExpert.id}>
                            <div className="absolute inset-0 bg-gradient-to-tr from-primary/80 to-transparent translate-x-4 translate-y-4 rounded-[2.5rem]"></div>
                            <img
                                src={currentExpert.img}
                                alt={currentExpert.name}
                                className="relative z-10 w-full h-[400px] rounded-[2.5rem] object-cover shadow-2xl"
                            />
                            <div className="absolute -bottom-6 -left-6 bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-3xl shadow-2xl z-20 text-white w-64">
                                <p className="font-serif font-bold text-2xl mb-1">{currentExpert.name}</p>
                                <p className="text-primary text-xs font-sans uppercase tracking-widest font-bold">{currentExpert.role}</p>
                            </div>
                        </div>
                    </div>

                    {/* Right: Text Content */}
                    <div className="w-full lg:w-7/12 space-y-8 mt-12 lg:mt-0">
                        <div>
                            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 leading-tight drop-shadow-sm">
                                Думаете, агенту важно продать самый дорогой тур <span className="text-primary italic">ради комиссии?</span>
                            </h2>
                            <p className="text-gray-300 font-sans text-lg leading-relaxed mb-6">
                                Мы — команда фанатов своего дела. За 14 лет работы мы лично проверили отельную базу в 34 странах. Мы покажем вам то, что скрыто за красивыми картинками агрегаторов.
                            </p>
                            <div className="w-16 h-1 bg-primary rounded-full"></div>
                        </div>

                        <div className="space-y-4 min-h-[120px] animate-fadeIn" key={`quote-${currentExpert.id}`}>
                            <p className="text-gray-100 font-sans text-lg leading-relaxed">
                                {currentExpert.quote}
                            </p>
                            <p className="text-gray-100 font-sans text-lg leading-relaxed">
                                Мы подбираем тур <strong className="text-primary font-semibold">строго в заявленных финансовых рамках.</strong>
                            </p>
                        </div>

                        <div className="bg-gradient-to-r from-white/10 to-transparent border-l-4 border-primary p-6 rounded-r-2xl backdrop-blur-sm">
                            <p className="font-serif text-xl md:text-2xl italic text-white drop-shadow-sm">
                                «Наша задача — сделать так, чтобы вы вернулись к нам через год, а не заработать на вас один раз.»
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Masters;
