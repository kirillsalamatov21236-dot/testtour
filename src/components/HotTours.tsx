import React from 'react';

const HotTours = () => {
    const tours = [
        {
            id: 1,
            country: 'Мальдивы',
            oldPrice: '150 000 ₽',
            newPrice: '105 000 ₽',
            discount: '-30%',
            image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        },
        {
            id: 2,
            country: 'Турция',
            oldPrice: '60 000 ₽',
            newPrice: '42 000 ₽',
            discount: '-30%',
            image: 'https://images.unsplash.com/photo-1541426062085-70321c8340d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        },
        {
            id: 3,
            country: 'Таиланд',
            oldPrice: '90 000 ₽',
            newPrice: '63 000 ₽',
            discount: '-30%',
            image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        },
    ];

    return (
        <section className="py-24 bg-gray-50 pb-32" id="hot-tours">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div className="max-w-2xl">
                        <h2 className="text-3xl md:text-5xl font-serif font-bold text-dark mb-4 drop-shadow-sm">
                            Горящие туры
                        </h2>
                        <div className="w-20 h-1 bg-red-500 rounded-full mb-4"></div>
                        <p className="text-gray-600 font-sans text-lg">
                            Ограниченные предложения со скидкой до 30%. Доступны прямо сейчас.
                        </p>
                    </div>
                    <a href="#lead-form" className="hidden md:inline-flex items-center gap-2 text-red-500 font-bold hover:text-red-700 transition-colors">
                        Смотреть все
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {tours.map((tour) => (
                        <div
                            key={tour.id}
                            className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 flex flex-col group"
                        >
                            {/* Image Section */}
                            <div className="relative h-64 overflow-hidden">
                                <img
                                    src={tour.image}
                                    alt={tour.country}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />

                                {/* Fire icon badge */}
                                <div className="absolute top-4 left-4 bg-red-500 w-10 h-10 rounded-full flex items-center justify-center shadow-lg">
                                    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
                                    </svg>
                                </div>
                            </div>

                            {/* Content Section */}
                            <div className="p-6 md:p-8 flex-grow flex flex-col justify-between relative">

                                {/* Discount Badge */}
                                <div className="absolute -top-5 right-6 bg-red-500 text-white font-bold text-sm px-4 py-1.5 rounded-full shadow-md z-10">
                                    Скидка {tour.discount}
                                </div>

                                <div>
                                    <p className="text-red-500 font-sans font-bold text-sm uppercase tracking-wider mb-2">Горящее предложение!</p>
                                    <h3 className="text-3xl font-serif font-bold text-dark mb-4 group-hover:text-primary transition-colors">{tour.country}</h3>
                                </div>

                                <div className="mt-6 flex flex-col items-end">
                                    <span className="text-gray-400 font-sans line-through text-lg">{tour.oldPrice}</span>
                                    <div className="flex items-center justify-between w-full mt-1">
                                        <span className="text-gray-500 font-sans text-sm hover:text-dark transition-colors cursor-pointer border-b border-dashed border-gray-400">Подробнее</span>
                                        <span className="text-4xl font-sans font-black text-red-500 leading-none">{tour.newPrice}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-8 text-center md:hidden">
                    <a href="#lead-form" className="inline-flex items-center justify-center w-full bg-red-50 hover:bg-red-100 text-red-500 font-bold py-4 rounded-xl transition-colors">
                        Смотреть все горящие туры
                    </a>
                </div>
            </div>
        </section>
    );
};

export default HotTours;
