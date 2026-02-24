import React, { useState } from 'react';

const Quiz = () => {
    const [step, setStep] = useState(1);
    const [answers, setAnswers] = useState<Record<number, string>>({});
    const [contact, setContact] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const totalSteps = 4; // 3 questions + 1 contact form

    const questions = [
        {
            id: 1,
            title: 'С кем вы планируете путешествие?',
            options: ['Еду один/одна', 'Вдвоем (пара)', 'С семьей (с детьми)', 'Большой компанией'],
        },
        {
            id: 2,
            title: 'Какой стиль отдыха вам ближе?',
            options: ['Активный (экскурсии, спорт)', 'Релакс на пляже', 'Тусовки и бары', 'Всё включено (из отеля ни ногой)'],
        },
        {
            id: 3,
            title: 'Какой ваш примерный бюджет на человека?',
            options: ['До 100 000 ₽', '100 000 - 150 000 ₽', '150 000 - 250 000 ₽', 'Свыше 250 000 ₽'],
        }
    ];

    const handleOptionSelect = (option: string) => {
        setAnswers({ ...answers, [step]: option });
        setTimeout(() => {
            setStep(step + 1);
        }, 400); // Small delay for UX
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!contact.trim()) return;
        setIsSubmitting(true);

        // Simulate API call
        setTimeout(() => {
            setStep(5); // Success step
            setIsSubmitting(false);
        }, 1500);
    };

    return (
        <section className="py-24 bg-dark relative overflow-hidden" id="quiz">
            {/* Decorative */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl relative z-10">

                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4">
                        Пройдите короткий тест
                    </h2>
                    <p className="text-gray-300 font-sans text-lg">
                        Ответьте на 3 вопроса и получите доступ к <span className="text-primary font-bold">закрытой базе горящих туров</span> и бонус -5 000 ₽ на первую поездку.
                    </p>
                </div>

                <div className="bg-white rounded-3xl p-6 md:p-12 shadow-2xl relative">

                    {step <= totalSteps && (
                        <div className="mb-8">
                            <div className="flex justify-between text-sm font-sans text-gray-400 mb-2 font-bold tracking-wider">
                                <span>Шаг {step} из {totalSteps}</span>
                                <span>{Math.round((step / totalSteps) * 100)}%</span>
                            </div>
                            <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                                <div
                                    className="bg-primary h-full transition-all duration-500 ease-out"
                                    style={{ width: `${(step / totalSteps) * 100}%` }}
                                ></div>
                            </div>
                        </div>
                    )}

                    {step <= 3 && (
                        <div className="animate-fadeIn">
                            <h3 className="text-2xl md:text-3xl font-serif font-bold text-dark mb-8 text-center">
                                {questions[step - 1].title}
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {questions[step - 1].options.map((option, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => handleOptionSelect(option)}
                                        className={`p-6 rounded-2xl border-2 text-left font-sans font-medium text-lg transition-all duration-300 ${answers[step] === option
                                                ? 'border-primary bg-yellow-50 text-dark shadow-md transform scale-[1.02]'
                                                : 'border-gray-100 hover:border-primary hover:bg-gray-50 text-gray-700'
                                            }`}
                                    >
                                        <div className="flex items-center justify-between">
                                            {option}
                                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${answers[step] === option ? 'border-primary bg-primary' : 'border-gray-300'
                                                }`}>
                                                {answers[step] === option && (
                                                    <svg className="w-4 h-4 text-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                                    </svg>
                                                )}
                                            </div>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {step === 4 && (
                        <div className="animate-fadeIn text-center max-w-xl mx-auto py-8">
                            <div className="w-20 h-20 bg-yellow-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                <span className="text-4xl text-primary">🎁</span>
                            </div>
                            <h3 className="text-3xl font-serif font-bold text-dark mb-4">
                                Отлично! Подборка готова.
                            </h3>
                            <p className="text-gray-600 font-sans mb-8 leading-relaxed">
                                Введите номер телефона, чтобы зафиксировать скидку <span className="font-bold text-dark">-5 000 ₽</span> за ваш номер и получить 3 идеальных варианта отдыха в WhatsApp.
                            </p>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <input
                                    type="tel"
                                    required
                                    placeholder="+7 (999) 000-00-00"
                                    value={contact}
                                    onChange={(e) => setContact(e.target.value)}
                                    className="w-full px-6 py-4 rounded-xl border-2 border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/20 outline-none transition-all text-center text-xl font-sans text-dark tracking-wider"
                                />
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full bg-primary hover:bg-primary-hover text-dark font-sans font-bold text-xl px-8 py-5 rounded-xl transition-all duration-300 shadow-[0_4px_14px_0_rgba(255,204,0,0.39)] hover:shadow-[0_6px_20px_rgba(255,204,0,0.5)] flex items-center justify-center"
                                >
                                    {isSubmitting ? (
                                        <div className="w-6 h-6 border-4 border-dark border-r-transparent rounded-full animate-spin"></div>
                                    ) : (
                                        "Получить подборку и бонус"
                                    )}
                                </button>
                                <p className="text-xs text-gray-400 font-sans mt-4">
                                    Нажимая на кнопку, вы соглашаетесь с политикой конфиденциальности.
                                </p>
                            </form>
                        </div>
                    )}

                    {step === 5 && (
                        <div className="animate-fadeIn text-center max-w-xl mx-auto py-12">
                            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <svg className="w-12 h-12 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h3 className="text-3xl font-serif font-bold text-dark mb-4">
                                Успешно!
                            </h3>
                            <p className="text-gray-600 font-sans text-lg">
                                Ваша скидка закреплена за номером. Менеджер уже формирует подборку с учетом ваших ответов. Мы пришлем варианты в WhatsApp в течение 10-15 минут.
                            </p>
                        </div>
                    )}

                </div>
            </div>
        </section>
    );
};

export default Quiz;
