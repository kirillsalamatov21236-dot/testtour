import React, { useState, useEffect } from 'react';

const FormSection = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        destination: '',
        dates: '',
        budget: '',
        whatsapp: '',
        utm_source: '',
        utm_medium: '',
        utm_campaign: '',
    });

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        setFormData(prev => ({
            ...prev,
            utm_source: params.get('utm_source') || '',
            utm_medium: params.get('utm_medium') || '',
            utm_campaign: params.get('utm_campaign') || '',
        }));
    }, []);

    const [submitted, setSubmitted] = useState(false);

    const handleNextStep = (e: React.FormEvent) => {
        e.preventDefault();
        setStep(2);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.whatsapp) {
            alert("Пожалуйста, укажите ваш контактный номер.");
            return;
        }

        console.log("Submitting form data with UTMs:", formData);

        setSubmitted(true);
        setTimeout(() => {
            setSubmitted(false);
            setStep(1);
            setFormData(prev => ({ ...prev, destination: '', dates: '', budget: '', whatsapp: '' }));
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
                            Ответьте на пару вопросов. В течение 60 минут мы пришлем 3 проверенных варианта в WhatsApp.
                        </p>
                        <ul className="space-y-4 mb-8">
                            <li className="flex items-start gap-3">
                                <svg className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                </svg>
                                <span className="font-sans text-gray-800 font-medium">С видеообзорами номеров <strong>без ретуши</strong></span>
                            </li>
                            <li className="flex items-start gap-3">
                                <svg className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                </svg>
                                <span className="font-sans text-gray-800 font-medium">С честным описанием минусов отеля</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <svg className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                </svg>
                                <span className="font-sans text-gray-800 font-medium">С окончательной ценой <strong>до копейки</strong></span>
                            </li>
                        </ul>
                        <div className="border-l-4 border-primary pl-4 py-2 bg-yellow-50/50 rounded-r-lg">
                            <p className="font-sans text-sm text-dark italic font-medium">
                                Это вас ни к чему не обязывает — мы просто покажем, как должен выглядеть отдых, за который не жалко платить.
                            </p>
                        </div>
                    </div>

                    <div className="w-full md:w-1/2">
                        {submitted ? (
                            <div className="bg-green-50 rounded-2xl p-10 text-center border border-green-100 flex flex-col items-center justify-center min-h-[400px] animate-fadeIn">
                                <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-6">
                                    <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <h3 className="text-2xl font-bold font-serif text-dark mb-4">Берем в работу!</h3>
                                <p className="text-gray-600 font-sans">
                                    Ваша заявка принята. Менеджер уже формирует подборку с «Пакетом заботы». Ждите сообщение в WhatsApp!
                                </p>
                            </div>
                        ) : (
                            <div className="bg-gray-50 p-6 sm:p-10 rounded-3xl border border-gray-100 shadow-inner relative overflow-hidden transition-all duration-500 min-h-[420px] flex flex-col">

                                {/* Progress bar */}
                                <div className="absolute top-0 left-0 w-full h-1.5 bg-gray-200">
                                    <div
                                        className="h-full bg-primary transition-all duration-500"
                                        style={{ width: step === 1 ? '50%' : '100%' }}
                                    ></div>
                                </div>

                                {step === 1 ? (
                                    <form onSubmit={handleNextStep} className="space-y-5 animate-fadeIn flex-grow flex flex-col justify-center mt-4">
                                        <div className="text-center mb-2">
                                            <p className="text-xs uppercase tracking-widest text-gray-400 font-bold mb-1">Шаг 1 из 2</p>
                                            <h3 className="text-xl font-bold text-dark font-sans">Параметры отдыха</h3>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-semibold text-gray-800 mb-2 font-sans tracking-wide">Куда (или "Не знаю")</label>
                                            <input
                                                type="text"
                                                placeholder="Например: Турция, Египет, Азия"
                                                required
                                                className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all font-sans text-dark bg-white shadow-sm"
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
                                                    required
                                                    className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all font-sans text-dark bg-white shadow-sm"
                                                    value={formData.dates}
                                                    onChange={(e) => setFormData({ ...formData, dates: e.target.value })}
                                                />
                                            </div>
                                            <div className="w-1/2">
                                                <label className="block text-sm font-semibold text-gray-800 mb-2 font-sans tracking-wide">Бюджет</label>
                                                <input
                                                    type="text"
                                                    placeholder="≈ 150 000 ₽"
                                                    required
                                                    className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all font-sans text-dark bg-white shadow-sm"
                                                    value={formData.budget}
                                                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                                                />
                                            </div>
                                        </div>

                                        <button
                                            type="submit"
                                            className="w-full bg-dark hover:bg-gray-800 text-white font-sans font-bold text-lg px-6 py-4 rounded-xl transition-all duration-300 transform hover:scale-[1.02] mt-6 flex justify-center items-center gap-2 shadow-lg"
                                        >
                                            Далее
                                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                            </svg>
                                        </button>
                                    </form>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-5 animate-fadeIn flex-grow flex flex-col justify-center mt-4">
                                        <div className="text-center mb-6">
                                            <p className="text-xs uppercase tracking-widest text-primary font-bold mb-1">Финальный шаг</p>
                                            <h3 className="text-2xl font-bold font-serif text-dark mb-4">Почти готово!</h3>

                                            <div className="bg-yellow-50/80 p-4 rounded-xl border border-primary/20 text-left mb-6 relative overflow-hidden">
                                                <div className="absolute top-0 right-0 -mr-4 -mt-4 text-6xl opacity-10">🎁</div>
                                                <p className="text-sm font-bold text-dark mb-2 flex items-center gap-2">
                                                    Вместе с подборкой вы получите «Пакет заботы»:
                                                </p>
                                                <ul className="text-sm text-gray-700 space-y-2 relative z-10 font-sans">
                                                    <li className="flex items-start gap-2">
                                                        <svg className="w-4 h-4 text-green-500 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                                                        Инструкцию по обмену валюты и связи
                                                    </li>
                                                    <li className="flex items-start gap-2">
                                                        <svg className="w-4 h-4 text-green-500 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                                                        Проверку отеля на скрытые налоги
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-semibold text-gray-800 mb-2 font-sans tracking-wide">Куда отправить варианты? (WhatsApp)</label>
                                            <input
                                                type="tel"
                                                required
                                                placeholder="+7 999 000-00-00"
                                                className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all font-sans text-dark bg-white shadow-sm text-lg text-center tracking-wider"
                                                value={formData.whatsapp}
                                                onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                                            />
                                        </div>

                                        <button
                                            type="submit"
                                            className="w-full bg-primary hover:bg-primary-hover text-dark font-sans font-bold text-lg px-6 py-4 rounded-xl transition-all duration-300 transform hover:scale-[1.02] mt-4 flex justify-center items-center gap-2 shadow-[0_4px_14px_0_rgba(255,204,0,0.39)]"
                                        >
                                            <svg className="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path fillRule="evenodd" d="M12.026 2c-5.526 0-9.998 4.472-9.998 9.998 0 5.526 4.472 9.998 9.998 9.998 5.526 0 10.026-4.472 10.026-9.998.002-5.526-4.498-9.998-10.026-9.998zm3.621 14.814c-.16.452-.619.689-1.07.568-1.554-.417-3.036-1.293-4.22-2.476-1.185-1.185-2.06-2.667-2.477-4.22-.122-.451.115-.91.567-1.07l1.731-.464c.25-.067.51.042.646.265l1.096 1.758c.118.19.068.439-.115.57.001.001-1.037.74-.833 1.503.204.764 1.502-.834 1.502-.834.133-.183.38-.233.571-.114l1.758 1.095c.223.136.331.396.265.646l-.464 1.73z" clipRule="evenodd" />
                                            </svg>
                                            Получить 3 варианта и бонус
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setStep(1)}
                                            className="w-full text-center text-sm text-gray-400 hover:text-gray-600 font-sans mt-2"
                                        >
                                            Назад
                                        </button>
                                    </form>
                                )}
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default FormSection;
