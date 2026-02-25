import React, { useState, useEffect, useRef } from 'react';
import { chatService } from '../ChatService';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, ShieldCheck, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function Chat() {
    const [messages, setMessages] = useState([
        { role: 'agent', content: 'Salam ! Bienvenue dans notre boutique. Je suis votre guide personnel du souk. Comment puis-je vous aider aujourd\'hui ?' }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);
    const sessionId = chatService.getSessionId();
    const navigate = useNavigate();

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage = input.trim();
        setInput('');
        setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
        setIsLoading(true);

        try {
            const response = await chatService.sendMessage(userMessage, sessionId);
            setMessages(prev => [...prev, { role: 'agent', content: response.response }]);
        } catch (error) {
            setMessages(prev => [...prev, { role: 'agent', content: "Désolé, j'ai rencontré un petit problème technique. Pourriez-vous répéter ?" }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-[calc(100vh-80px)] bg-souk-cream relative flex flex-col items-center justify-center p-4">
            <div className="absolute inset-0 z-0 zellige-overlay bg-souk-emerald/5 opacity-10"></div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative z-10 w-full max-w-5xl h-[85vh] flex flex-col md:flex-row bg-white rounded-[2.5rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.15)] border border-stone-200 overflow-hidden"
            >
                {/* Sidebar Info - Concierge Feel */}
                <div className="hidden md:flex w-1/3 bg-souk-emerald p-10 flex-col justify-between text-white relative">
                    <div className="absolute inset-0 zellige-overlay"></div>
                    <div className="relative z-10 text-center">
                        <div className="w-24 h-24 bg-white/10 rounded-full mx-auto flex items-center justify-center text-4xl mb-6 backdrop-blur-md border border-white/20">👳🏾‍♂️</div>
                        <h2 className="text-3xl font-bold mb-2 font-serif">Hassan</h2>
                        <p className="text-emerald-200 text-sm font-medium tracking-wide uppercase">Votre Maître du Souk</p>
                        <div className="mt-8 space-y-4 text-left">
                            <div className="flex items-center gap-3 text-sm text-emerald-100">
                                <ShieldCheck size={18} className="text-souk-gold" />
                                Paiement 100% Sécurisé
                            </div>
                            <div className="flex items-center gap-3 text-sm text-emerald-100">
                                <CheckCircle size={18} className="text-souk-gold" />
                                Livraison Internationale
                            </div>
                        </div>
                    </div>

                    <div className="relative z-10">
                        <button
                            onClick={() => navigate('/suivi')}
                            className="w-full bg-souk-gold text-white py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-3 hover:bg-amber-600 transition-all shadow-xl shadow-amber-900/20 group"
                        >
                            ACCEPTER LA NÉGOCIATION
                            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                        </button>
                        <p className="text-[10px] text-center mt-4 text-emerald-300 font-bold tracking-tighter uppercase opacity-60">Validez votre prix spécial maintenant</p>
                    </div>
                </div>

                {/* Chat Area */}
                <div className="flex-grow flex flex-col bg-stone-50/30">
                    <header className="p-6 border-b border-stone-100 flex items-center justify-between md:hidden bg-white">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-souk-emerald rounded-full flex items-center justify-center">👳🏾‍♂️</div>
                            <div>
                                <h3 className="font-bold text-slate-800">Hassan AI</h3>
                                <p className="text-[10px] text-emerald-600 font-black uppercase">En ligne</p>
                            </div>
                        </div>
                        <button onClick={() => navigate('/suivi')} className="text-xs bg-souk-gold text-white px-4 py-2 rounded-full font-bold">Accepter</button>
                    </header>

                    <main className="flex-grow overflow-y-auto p-8 space-y-6 scrollbar-hide">
                        {messages.map((msg, idx) => (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                key={idx}
                                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div className={`max-w-[85%] px-6 py-4 rounded-[1.8rem] text-[0.95rem] leading-relaxed shadow-sm ${msg.role === 'user'
                                        ? 'bg-souk-emerald text-white font-medium rounded-tr-none'
                                        : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none font-medium'
                                    }`}>
                                    {msg.content}
                                </div>
                            </motion.div>
                        ))}
                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="bg-white px-5 py-3 rounded-2xl border border-stone-100 shadow-sm flex items-center gap-3 italic text-stone-400 text-sm">
                                    <span className="flex gap-1">
                                        <span className="w-1.5 h-1.5 bg-souk-emerald rounded-full animate-bounce"></span>
                                        <span className="w-1.5 h-1.5 bg-souk-emerald rounded-full animate-bounce delay-75"></span>
                                        <span className="w-1.5 h-1.5 bg-souk-emerald rounded-full animate-bounce delay-150"></span>
                                    </span>
                                    Hassan réfléchit...
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </main>

                    <form className="p-6 bg-white border-t border-stone-100 flex gap-3" onSubmit={handleSend}>
                        <input
                            type="text"
                            className="flex-grow px-6 py-4 bg-stone-50 border-none rounded-2xl focus:ring-2 focus:ring-souk-emerald/10 focus:outline-none placeholder-stone-400 text-slate-700 font-medium"
                            placeholder="Posez votre question à Hassan..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            disabled={isLoading}
                        />
                        <button
                            type="submit"
                            className="w-14 h-14 bg-souk-emerald text-white rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-900/10 hover:bg-emerald-950 transition-colors disabled:opacity-50"
                            disabled={isLoading || !input.trim()}
                        >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M22 2L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    </form>
                </div>
            </motion.div>
        </div>
    );
}

export default Chat;
