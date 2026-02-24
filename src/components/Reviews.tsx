import React from 'react';

const Reviews = () => {
    return (
        <section className="py-24 bg-gray-50 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-opacity-10" id="reviews">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-dark mb-6 leading-tight">
                        Не верите вылизанным отзывам на сайтах?
                    </h2>
                    <div className="w-20 h-1 bg-primary left-1/2 -ml-10 rounded-full mb-6 mx-auto relative"></div>
                    <p className="text-xl text-dark font-sans font-bold mb-4">
                        Мы тоже.
                    </p>
                    <p className="text-lg text-gray-600 font-sans leading-relaxed">
                        Поэтому не публикуем заказные тексты. <span className="font-semibold text-dark">8 из 10 новых клиентов приходят к нам по рекомендации друзей.</span>
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {/* Chat 1 */}
                    <div className="bg-white rounded-3xl p-6 shadow-md border border-gray-200">
                        <div className="flex items-center gap-3 mb-6 border-b border-gray-100 pb-4">
                            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                                    <path fillRule="evenodd" d="M2.002 6.58A2 2 0 014.004 4.6h15.992a2 2 0 012.004 1.98v10.84a2 2 0 01-2.004 1.98H4.004a2 2 0 01-2.002-1.98V6.58zm12.673 2.91a.75.75 0 00-1.05-.14l-4.14 3.31-2.06-1.54a.75.75 0 00-.9.1 1.05 1.05 0 00-.1.95L8.985 14h.001c.14.19.36.3.6.3a.75.75 0 00.58-.28l4.65-5.58a.75.75 0 00-.14-1.05z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <div>
                                <h4 className="font-bold text-dark font-sans text-sm">Клиент: Решение в 2 ночи</h4>
                                <p className="text-xs text-gray-400">WhatsApp переписка</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="bg-gray-100 rounded-lg rounded-tl-none p-3 text-sm text-gray-700 max-w-[85%] font-sans">
                                Ирина, спасите! Нас привезли, а портье говорит, что мест нет, хотя ваучер на руках! 😭
                            </div>
                            <div className="bg-[#E7F8F0] border border-[#d2efe2] rounded-lg rounded-tr-none p-3 text-sm text-gray-800 max-w-[85%] ml-auto font-sans relative">
                                Без паники. Уже звоню принимающей стороне. Пейте кофе, 10 минут.
                            </div>
                            <div className="bg-[#E7F8F0] border border-[#d2efe2] rounded-lg rounded-tr-none p-3 text-sm text-gray-800 max-w-[85%] ml-auto font-sans relative">
                                Подошла менеджер? Вас переселяют в соседнюю пятерку классом выше (без доплат).
                            </div>
                            <div className="bg-gray-100 rounded-lg rounded-tl-none p-3 text-sm text-gray-700 max-w-[85%] font-sans">
                                Да!!! Дали шикарный сьют с видом на сад. Вы просто святая, спасибо огромное! ❤️
                            </div>
                        </div>
                    </div>

                    {/* Chat 2 */}
                    <div className="bg-white rounded-3xl p-6 shadow-md border border-gray-200">
                        <div className="flex items-center gap-3 mb-6 border-b border-gray-100 pb-4">
                            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                                    <path fillRule="evenodd" d="M2.002 6.58A2 2 0 014.004 4.6h15.992a2 2 0 012.004 1.98v10.84a2 2 0 01-2.004 1.98H4.004a2 2 0 01-2.002-1.98V6.58zm12.673 2.91a.75.75 0 00-1.05-.14l-4.14 3.31-2.06-1.54a.75.75 0 00-.9.1 1.05 1.05 0 00-.1.95L8.985 14h.001c.14.19.36.3.6.3a.75.75 0 00.58-.28l4.65-5.58a.75.75 0 00-.14-1.05z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <div>
                                <h4 className="font-bold text-dark font-sans text-sm">Клиент: Ожидание/Реальность</h4>
                                <p className="text-xs text-gray-400">WhatsApp переписка</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="bg-[#E7F8F0] border border-[#d2efe2] rounded-lg rounded-tr-none p-3 text-sm text-gray-800 max-w-[85%] ml-auto font-sans relative">
                                [Видео] Отправляю вам видео с территории, снял только что. Как видите, бассейн чистый, никакой зелени, как писали в отзывах 2021 года.
                            </div>
                            <div className="bg-gray-100 rounded-lg rounded-tl-none p-3 text-sm text-gray-700 max-w-[85%] font-sans">
                                Супер! Бронируем его.
                            </div>
                            <div className="text-center text-xs text-gray-400 my-2">5 дней спустя</div>
                            <div className="bg-gray-100 rounded-lg rounded-tl-none p-3 text-sm text-gray-700 max-w-[85%] font-sans">
                                Алексей, мы на месте! Реальность на 100% совпала с вашим видео! Питание отличное, пляж шикарный. Спасибо за честность! ☀🌴
                            </div>
                        </div>
                    </div>

                    {/* Chat 3 */}
                    <div className="bg-white rounded-3xl p-6 shadow-md border border-gray-200">
                        <div className="flex items-center gap-3 mb-6 border-b border-gray-100 pb-4">
                            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                                    <path fillRule="evenodd" d="M2.002 6.58A2 2 0 014.004 4.6h15.992a2 2 0 012.004 1.98v10.84a2 2 0 01-2.004 1.98H4.004a2 2 0 01-2.002-1.98V6.58zm12.673 2.91a.75.75 0 00-1.05-.14l-4.14 3.31-2.06-1.54a.75.75 0 00-.9.1 1.05 1.05 0 00-.1.95L8.985 14h.001c.14.19.36.3.6.3a.75.75 0 00.58-.28l4.65-5.58a.75.75 0 00-.14-1.05z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <div>
                                <h4 className="font-bold text-dark font-sans text-sm">Клиент: Без доплат</h4>
                                <p className="text-xs text-gray-400">WhatsApp переписка</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="bg-gray-100 rounded-lg rounded-tl-none p-3 text-sm text-gray-700 max-w-[85%] font-sans">
                                Друзья только что вернулись из Rixos, на месте содрали еще 15000 руб за какие-то страховки и сборы. У нас так же будет??
                            </div>
                            <div className="bg-[#E7F8F0] border border-[#d2efe2] rounded-lg rounded-tr-none p-3 text-sm text-gray-800 max-w-[85%] ml-auto font-sans relative">
                                У вас в договоре зафиксирована финальная сумма 345 000 руб. Все топливные и аэропортовые сборы уже внутри. Налога в вашем отеле нет.
                            </div>
                            <div className="bg-[#E7F8F0] border border-[#d2efe2] rounded-lg rounded-tr-none p-3 text-sm text-gray-800 max-w-[85%] ml-auto font-sans relative">
                                Никаких доплат с вас не возьмут 100%.
                            </div>
                            <div className="bg-gray-100 rounded-lg rounded-tl-none p-3 text-sm text-gray-700 max-w-[85%] font-sans">
                                Выдыхаю) Спасибо, что все прозрачно! 🙌
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Reviews;
