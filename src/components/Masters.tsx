import React from 'react';

const Masters = () => {
    return (
        <section className="py-24 bg-dark text-white" id="masters">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
                <div className="flex flex-col md:flex-row gap-12 lg:gap-20 items-center">

                    <div className="w-full md:w-5/12">
                        <div className="relative">
                            <div className="absolute inset-0 bg-primary translate-x-4 translate-y-4 rounded-3xl"></div>
                            <img
                                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                alt="Руководитель агентства"
                                className="relative z-10 w-full rounded-3xl object-cover shadow-2xl"
                                style={{ height: '500px' }}
                            />
                            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl z-20 text-dark">
                                <p className="font-serif font-bold text-xl mb-1">Ирина</p>
                                <p className="text-gray-500 text-sm font-sans uppercase tracking-wider">Руководитель агентства</p>
                            </div>
                        </div>
                    </div>

                    <div className="w-full md:w-7/12 space-y-8">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 leading-tight">
                                Думаете, агенту важно продать самый дорогой тур <span className="text-primary italic">ради комиссии?</span>
                            </h2>
                            <p className="text-gray-300 font-sans text-lg leading-relaxed mb-6">
                                Я — Ирина, руководитель агентства. За 14 лет работы я лично проверила отельную базу в 17 странах.
                            </p>
                            <div className="w-16 h-1 bg-primary rounded-full"></div>
                        </div>

                        <div className="space-y-4">
                            <p className="text-gray-100 font-sans text-lg leading-relaxed">
                                Я знаю, в каком отеле Египта персонал относится к русским туристам наравне с европейцами, а где в Турции вас не заставят ждать заселения в холле до 14:00.
                            </p>
                            <p className="text-gray-100 font-sans text-lg leading-relaxed">
                                Мы подбираем тур <strong className="text-primary font-semibold">строго в заявленных финансовых рамках.</strong>
                            </p>
                        </div>

                        <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-sm">
                            <p className="font-serif text-xl italic text-gray-200">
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
