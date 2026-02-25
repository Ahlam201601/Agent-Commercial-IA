import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, MessageSquare, ArrowRight, Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

function Home() {
    return (
        <div className="relative min-h-[calc(100vh-80px)] overflow-hidden bg-souk-cream">
            {/* Visual Background Elements */}
            <div className="absolute inset-0 z-0 zellige-overlay bg-souk-emerald/5 opacity-20"></div>
            <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-souk-gold/5 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-souk-emerald/5 rounded-full blur-[120px]"></div>

            <div className="relative z-10 container mx-auto px-4 pt-8 md:pt-10 pb-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-souk-emerald/5 border border-emerald-900/10 text-emerald-900 font-black text-[10px] tracking-[0.2em] uppercase mb-8">
                            <span className="w-2 h-2 rounded-full bg-souk-gold animate-pulse"></span>
                            Authenticité Garantie
                        </div>

                        <h1 className="text-6xl md:text-8xl font-black mb-10 leading-[0.9] text-slate-900">
                            Souk <br />
                            <span className="text-souk-emerald italic font-serif">Digital</span> <br />
                            <span className="text-souk-gold">Marocain</span>
                        </h1>

                        <p className="text-xl text-slate-600 mb-12 leading-relaxed max-w-lg">
                            L'âme de l'artisanat ancestral marocain, sublimé par la technologie.
                            Laissez-vous guider au cœur de la médina depuis chez vous.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-5">
                            <Link to="/chat" className="btn-primary py-5 px-10 text-lg group shadow-2xl">
                                Négocier avec Hassan
                                <MessageSquare size={22} className="transition-transform group-hover:rotate-12" />
                            </Link>
                            <Link to="/catalogue" className="btn-secondary py-5 px-10 text-lg group bg-white !text-souk-gold border border-souk-gold/20 hover:!bg-amber-50 shadow-xl">
                                Voir la Collection
                                <ArrowRight size={22} className="transition-transform group-hover:translate-x-2" />
                            </Link>
                        </div>

                        <div className="mt-16 flex items-center gap-8 pt-8 border-t border-stone-200/60">
                            <div>
                                <p className="text-3xl font-black text-slate-800">450+</p>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Pièces Uniques</p>
                            </div>
                            <div>
                                <p className="text-3xl font-black text-slate-800">100%</p>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Fait Main</p>
                            </div>
                            <div className="flex -space-x-3">
                                {[1, 2, 3, 4].map(i => (
                                    <div key={i} className="w-12 h-12 rounded-full border-4 border-white overflow-hidden shadow-sm">
                                        <img src={`https://i.pravatar.cc/150?u=${i + 10}`} alt="user" />
                                    </div>
                                ))}
                                <div className="w-12 h-12 rounded-full border-4 border-white bg-souk-emerald text-white flex items-center justify-center text-[10px] font-black shadow-sm">+99</div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="relative z-10 p-4 bg-white rounded-[3rem] shadow-2xl rotate-[-2deg] border border-stone-100">
                            <img
                                src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800"
                                alt="Maroccan Craft"
                                className="rounded-[2.5rem] w-full aspect-[4/5] object-cover"
                            />

                            {/* Hassan Card Overlay */}
                            <motion.div
                                initial={{ x: 50, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 0.8 }}
                                className="absolute bottom-[-40px] left-[-40px] md:left-[-60px] max-w-[280px] glass-panel p-8 rounded-[2rem] border-white/40 shadow-2xl rotate-[4deg]"
                            >
                                <Quote className="text-souk-gold mb-4 opacity-50" size={32} />
                                <p className="text-slate-800 font-medium leading-relaxed mb-6 italic">
                                    "Je choisis personnellement chaque pièce pour son âme et l'histoire qu'elle raconte."
                                </p>
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-souk-emerald rounded-full flex items-center justify-center text-xl">👳🏾‍♂️</div>
                                    <div>
                                        <h4 className="font-bold text-sm text-slate-900">Hassan</h4>
                                        <p className="text-[10px] text-emerald-600 font-black uppercase tracking-tight">Votre Guide du Souk</p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>

                        {/* Decorative Zellige Pattern */}
                        <div className="absolute top-[-20px] right-[-20px] w-40 h-40 zellige-overlay bg-souk-gold/40 rounded-3xl -z-10 rotate-12"></div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}

export default Home;
