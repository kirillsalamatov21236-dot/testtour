import React, { useState, useEffect, useRef } from 'react';

const ManagerChat = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [message, setMessage] = useState('');
    const [hasUnread, setHasUnread] = useState(true);
    const chatRef = useRef<HTMLDivElement>(null);

    // Close chat when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (chatRef.current && !chatRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleOpen = () => {
        setIsOpen(true);
        setHasUnread(false);
    };

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!message.trim()) return;

        // Redirect to WhatsApp with the message
        const phone = "79990000000"; // Replace with actual WhatsApp number
        const text = encodeURIComponent(message);
        window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
        setMessage('');
        setIsOpen(false);
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 font-sans" ref={chatRef}>

            {/* Chat Window */}
            <div
                className={`absolute bottom-20 right-0 w-80 sm:w-80 bg-white rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 transform origin-bottom-right border border-gray-100 ${isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'
                    }`}
            >
                {/* Chat Header */}
                <div className="bg-gray-50 border-b border-gray-100 p-4 flex items-center gap-3">
                    <div className="relative">
                        <img
                            src="https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
                            alt="Maria Manager"
                            className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                        />
                        <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></div>
                    </div>
                    <div>
                        <h4 className="font-bold text-dark leading-tight">Мария</h4>
                        <p className="text-xs text-gray-500">Ваш личный менеджер</p>
                    </div>
                    <button
                        onClick={() => setIsOpen(false)}
                        className="ml-auto text-gray-400 hover:text-gray-600 p-1"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Chat Body */}
                <div className="p-4 bg-gray-50/50 min-h-[250px] flex flex-col justify-end">
                    <div className="space-y-4 mb-4">
                        <div className="flex justify-start">
                            <div className="bg-white border border-gray-100 text-gray-800 p-3.5 rounded-2xl rounded-tl-sm shadow-sm max-w-[85%] text-sm leading-relaxed">
                                <span className="font-semibold block mb-1">Здравствуйте! 👋</span>
                                Я помогу вам подобрать идеальный тур. Какие у вас пожелания?
                            </div>
                        </div>
                    </div>
                </div>

                {/* Chat Input */}
                <div className="p-3 border-t border-gray-100 bg-white">
                    <form onSubmit={handleSend} className="flex items-center gap-2">
                        <input
                            type="text"
                            placeholder="Напишите сообщение..."
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            className="flex-grow bg-gray-100 border-none px-4 py-2.5 rounded-full text-sm focus:ring-2 focus:ring-primary outline-none"
                        />
                        <button
                            type="submit"
                            disabled={!message.trim()}
                            className={`p-2.5 rounded-full flex-shrink-0 transition-colors ${message.trim() ? 'bg-primary text-dark cursor-pointer' : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                }`}
                        >
                            <svg className="w-5 h-5 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                            </svg>
                        </button>
                    </form>
                    <p className="text-[10px] text-gray-400 text-center mt-2">Откроется чат в WhatsApp</p>
                </div>
            </div>

            {/* Floating Button */}
            <button
                onClick={isOpen ? () => setIsOpen(false) : handleOpen}
                className="w-16 h-16 bg-primary text-dark rounded-full shadow-2xl flex items-center justify-center transform transition-transform hover:scale-110 relative"
            >
                {hasUnread && !isOpen && (
                    <span className="absolute -top-1 -right-1 flex h-4 w-4">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 border-2 border-white"></span>
                    </span>
                )}

                {isOpen ? (
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                ) : (
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                    </svg>
                )}
            </button>
        </div>
    );
};

export default ManagerChat;
