import React, { useState } from 'react';

const FormSection = () => {
    const [formData, setFormData] = useState({
        destination: '',
        dates: '',
        budget: '',
        whatsapp: '',
    });

    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.whatsapp) {
            alert("Пожалуйста, укажите ваш контактный номер.");
            return;
        }

        // Here an actual API call would take place
        setSubmitted(true);
        setTimeout(() => {
            setSubmitted(false);
            setFormData({ destination: '', dates: '', budget: '', whatsapp: '' });
        }, 5000);
    };

    return (
        <section className="py-24 bg-dark relative overflow-hidden" id="lead-form">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-primary/20 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-primary/20 rounded-full blur-3xl pointer-events-none"></div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl relative z-10">
                <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-2xl flex flex-col md:flex-row gap-12 items-center">

                    <div className="w-full md:w-1/2">
                        <h2 className="text-3xl lg:text-4xl font-serif font-bold text-dark mb-6 leading-tight">
                            Готовы увидеть, как выглядит честная подборка отелей под ваш запрос?
                        </h2>
                        <p className="text-gray-600 font-sans text-lg mb-8 leading-relaxed">
                            Оставьте параметры поездки. В течение 60 минут мы пришлем 3 проверенных варианта в WhatsApp.
                        </p>
                        <ul className="space-y-4 mb-8">
                            <li className="flex items-start gap-3">
                                <svg className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                </svg>
                                <span className="font-sans text-gray-800 font-medium">С видеообзорами номеров</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <svg className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                </svg>
                                <span className="font-sans text-gray-800 font-medium">С честным описанием минусов</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <svg className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                </svg>
                                <span className="font-sans text-gray-800 font-medium">С окончательной ценой до копейки</span>
                            </li>
                        </ul>
                        <div className="border-l-4 border-gray-200 pl-4 py-2">
                            <p className="font-sans text-sm text-gray-500 italic">
                                Это вас ни к чему не обязывает — мы просто покажем, как должен выглядеть отдых, за который не жалко платить.
                            </p>
                        </div>
                    </div>

                    <div className="w-full md:w-1/2">
                        {submitted ? (
                            <div className="bg-green-50 rounded-2xl p-10 text-center border border-green-100 flex flex-col items-center justify-center min-h-[400px]">
                                <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-6">
                                    <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <h3 className="text-2xl font-bold font-serif text-dark mb-4">Принято!</h3>
                                <p className="text-gray-600 font-sans">
                                    Ваша заявка отправлена. В течение 60 минут мы пришлем варианты в WhatsApp на указанный номер.
                                </p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5 bg-gray-50 p-6 sm:p-10 rounded-3xl border border-gray-100 shadow-inner">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-800 mb-2 font-sans tracking-wide">Куда (или "Не знаю")</label>
                                    <input
                                        type="text"
                                        placeholder="Например: Турция, Египет, Азия"
                                        className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all font-sans text-dark bg-white"
                                        value={formData.destination}
                                        onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                                    />
                                </div>
                                <div className="flex gap-4">
                                    <div className="w-1/2">
                                        <label className="block text-sm font-semibold text-gray-800 mb-2 font-sans tracking-wide">Даты / Месяц</label>
                                        <input
                                            type="text"
                                            placeholder="Июль / 10-15 мая"
                                            className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all font-sans text-dark bg-white"
                                            value={formData.dates}
                                            onChange={(e) => setFormData({ ...formData, dates: e.target.value })}
                                        />
                                    </div>
                                    <div className="w-1/2">
                                        <label className="block text-sm font-semibold text-gray-800 mb-2 font-sans tracking-wide">Бюджет</label>
                                        <input
                                            type="text"
                                            placeholder="≈ 150 000 ₽"
                                            className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all font-sans text-dark bg-white"
                                            value={formData.budget}
                                            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-800 mb-2 font-sans tracking-wide">Номер WhatsApp <span className="text-red-500">*</span></label>
                                    <input
                                        type="tel"
                                        required
                                        placeholder="+7 999 000-00-00"
                                        className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all font-sans text-dark bg-white"
                                        value={formData.whatsapp}
                                        onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-primary hover:bg-primary-hover text-dark font-sans font-bold text-lg px-6 py-4 rounded-xl transition-all duration-300 transform hover:scale-[1.02] mt-6 flex justify-center items-center gap-2 shadow-[0_4px_14px_0_rgba(255,204,0,0.39)]"
                                >
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path fillRule="evenodd" d="M12.026 2c-5.526 0-9.998 4.472-9.998 9.998 0 5.526 4.472 9.998 9.998 9.998 5.526 0 10.026-4.472 10.026-9.998.002-5.526-4.498-9.998-10.026-9.998zm3.621 14.814c-.16.452-.619.689-1.07.568-1.554-.417-3.036-1.293-4.22-2.476-1.185-1.185-2.06-2.667-2.477-4.22-.122-.451.115-.91.567-1.07l1.731-.464c.25-.067.51.042.646.265l1.096 1.758c.118.19.068.439-.115.57.001.001-1.037.74-.833 1.503.204.764 1.502-.834 1.502-.834.133-.183.38-.233.571-.114l1.758 1.095c.223.136.331.396.265.646l-.464 1.73z" clipRule="evenodd" />
                                    </svg>
                                    Получить 3 варианта в WhatsApp
                                </button>
                                <p className="text-xs text-center text-gray-400 mt-4 font-sans">
                                    <span className="font-semibold block mb-1">(без спама и звонков)</span>
                                    Нажимая на кнопку, вы соглашаетесь с обработкой персональных данных.
                                </p>
                            </form>
                        )}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default FormSection;
