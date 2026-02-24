import React, { useState, useEffect } from 'react';

// Define the Tour Type
type Tour = {
    id: number;
    country: string;
    oldPrice: string;
    newPrice: string;
    discount: string;
    image: string;
    rating: string;
    pricePerPerson: string;
    description: string;
    duration: string;
    group: string;
    location: string;
};

const HotTours = () => {
    const [selectedTour, setSelectedTour] = useState<Tour | null>(null);

    const tours: Tour[] = [
        {
            id: 1,
            country: 'Мальдивы',
            oldPrice: '150 000 ₽',
            newPrice: '105 000 ₽',
            discount: '-30%',
            image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            rating: '4,9',
            pricePerPerson: 'от 52 500 ₽ / чел',
            description: 'Мальдивы — это райские острова с белоснежным песком, кристально чистым океаном и роскошными виллами на воде. Идеальное место для романтического отдыха и полной перезагрузки вдали от суеты.',
            duration: '7 дней',
            group: 'Двое (пара)',
            location: 'Атолл Мале',
        },
        {
            id: 2,
            country: 'Турция',
            oldPrice: '60 000 ₽',
            newPrice: '42 000 ₽',
            discount: '-30%',
            image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            rating: '4,8',
            pricePerPerson: 'от 21 000 ₽ / чел',
            description: 'Турция — страна контрастов, объединяющая богатую историю, теплое море и знаменитое гостеприимство «всё включено». Лучший выбор для насыщенного семейного отдыха.',
            duration: '10 дней',
            group: 'до 4 чел',
            location: 'Анталья',
        },
        {
            id: 3,
            country: 'Таиланд',
            oldPrice: '90 000 ₽',
            newPrice: '63 000 ₽',
            discount: '-30%',
            image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            rating: '4,7',
            pricePerPerson: 'от 31 500 ₽ / чел',
            description: 'Таиланд — страна улыбок, тропических джунглей, экзотической кухни и невероятных закатов на берегу Андаманского моря. Почувствуйте свободу и восточный колорит.',
            duration: '12 дней',
            group: 'до 6 чел',
            location: 'Пхукет',
        },
    ];

    // Disable body scroll when modal is open
    useEffect(() => {
        if (selectedTour) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [selectedTour]);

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
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {tours.map((tour) => (
                        <div
                            key={tour.id}
                            onClick={() => setSelectedTour(tour)}
                            className="bg-white rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 flex flex-col group cursor-pointer"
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
            </div>

            {/* Modern Modal Overlay */}
            <div
                className={`fixed inset-0 z-[100] flex items-center justify-center transition-all duration-300 px-4 sm:px-6 md:px-0 ${selectedTour ? 'opacity-100 visible' : 'opacity-0 invisible'
                    }`}
            >
                {/* Backdrop */}
                <div
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm cursor-pointer"
                    onClick={() => setSelectedTour(null)}
                ></div>

                {/* Modal Window (Mobile-first responsive to look like the reference on small screens, expands naturally on desktop) */}
                <div
                    className={`relative w-full max-w-md bg-[#f9f9f9] md:rounded-[2.5rem] rounded-[2rem] overflow-hidden shadow-2xl overflow-y-auto max-h-[90vh] transition-transform duration-500 transform ${selectedTour ? 'translate-y-0 scale-100' : 'translate-y-10 scale-95'
                        } flex flex-col`}
                >
                    {selectedTour && (
                        <>
                            {/* Top Navigation Overlay */}
                            <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-20 text-white">
                                <button
                                    onClick={() => setSelectedTour(null)}
                                    className="w-10 h-10 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center hover:bg-black/30 transition shadow-sm"
                                >
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                                    </svg>
                                </button>
                                <span className="font-semibold text-lg tracking-wide font-sans shadow-black drop-shadow-md">Travelata</span>
                                <div className="w-10"></div> {/* Spacer for centering */}
                            </div>

                            {/* Header Image */}
                            <div className="relative h-72 md:h-80 w-full flex-shrink-0">
                                <img
                                    src={selectedTour.image}
                                    alt={selectedTour.country}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/20"></div>
                            </div>

                            {/* Main Content Area (Overlapping the image slightly) */}
                            <div className="relative z-10 bg-white rounded-t-[2rem] -mt-10 px-8 pt-8 pb-6 shadow-sm">
                                <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6"></div>

                                <h2 className="text-[2.5rem] font-bold text-dark mb-4 font-sans leading-none tracking-tight">
                                    {selectedTour.country}
                                </h2>

                                <div className="flex items-center text-lg font-sans">
                                    <span className="flex items-center text-yellow-500 font-bold mr-3">
                                        <svg className="w-6 h-6 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                        {selectedTour.rating}
                                    </span>
                                    <span className="text-gray-300 mx-2">|</span>
                                    <span className="text-gray-800 font-medium">{selectedTour.pricePerPerson}</span>
                                </div>
                            </div>

                            {/* Details & Features Background Wrapper */}
                            <div className="bg-[#f9f9f9] px-8 py-6 flex-grow flex flex-col justify-between">

                                <div className="mb-8">
                                    <h3 className="text-2xl font-bold text-dark mb-3 font-sans">О месте</h3>
                                    <p className="text-gray-600 font-sans leading-relaxed text-[15px]">
                                        {selectedTour.description}
                                    </p>
                                </div>

                                {/* Icons Grid */}
                                <div className="grid grid-cols-3 gap-2 mb-10">
                                    <div className="flex flex-col items-center text-center">
                                        <div className="w-14 h-14 rounded-full bg-yellow-100/50 border border-yellow-200 flex items-center justify-center mb-3">
                                            <svg className="w-6 h-6 text-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        </div>
                                        <span className="text-[10px] text-gray-400 font-sans uppercase mb-1">Продолжительность</span>
                                        <span className="text-xs font-bold text-dark font-sans">{selectedTour.duration}</span>
                                    </div>
                                    <div className="flex flex-col items-center text-center">
                                        <div className="w-14 h-14 rounded-full bg-yellow-100/50 border border-yellow-200 flex items-center justify-center mb-3">
                                            <svg className="w-6 h-6 text-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                            </svg>
                                        </div>
                                        <span className="text-[10px] text-gray-400 font-sans uppercase mb-1">Группа</span>
                                        <span className="text-xs font-bold text-dark font-sans">{selectedTour.group}</span>
                                    </div>
                                    <div className="flex flex-col items-center text-center">
                                        <div className="w-14 h-14 rounded-full bg-yellow-100/50 border border-yellow-200 flex items-center justify-center mb-3">
                                            <svg className="w-6 h-6 text-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                        </div>
                                        <span className="text-[10px] text-gray-400 font-sans uppercase mb-1">Местоположение</span>
                                        <span className="text-xs font-bold text-dark font-sans">{selectedTour.location}</span>
                                    </div>
                                </div>

                                {/* Submit Button */}
                                <button
                                    onClick={() => {
                                        const formEL = document.getElementById('lead-form');
                                        setSelectedTour(null);
                                        setTimeout(() => formEL?.scrollIntoView({ behavior: 'smooth' }), 300);
                                    }}
                                    className="w-full bg-[#ffc107] hover:bg-[#ffb300] text-dark font-sans font-bold text-lg px-6 py-5 rounded-[1.25rem] transition-all duration-300 transform active:scale-95 shadow-md flex justify-center items-center"
                                >
                                    Забронировать
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>

        </section>
    );
};

export default HotTours;
