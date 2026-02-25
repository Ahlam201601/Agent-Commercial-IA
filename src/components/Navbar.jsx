import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, MessageSquare, MapPin, Home, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { path: '/', label: 'Accueil', icon: Home },
        { path: '/catalogue', label: 'Catalogue', icon: ShoppingBag },
        { path: '/chat', label: 'Hassan AI', icon: MessageSquare },
        { path: '/suivi', label: 'Espace Client', icon: MapPin },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${scrolled ? 'py-4 px-4 h-20' : 'py-8 px-8 h-32'
            }`}>
            <div className={`container mx-auto h-full px-8 rounded-[2rem] transition-all duration-500 flex items-center justify-between ${scrolled ? 'bg-white/90 backdrop-blur-2xl shadow-xl shadow-stone-950/5 border border-white/50' : 'bg-transparent'
                }`}>
                {/* Logo */}
                <Link to="/" className="flex items-center gap-3 group">
                    <div className="w-12 h-12 bg-souk-emerald rounded-2xl flex items-center justify-center text-2xl transition-all duration-500 group-hover:rotate-12 group-hover:scale-110 shadow-lg shadow-emerald-900/20">
                        🕌
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xl font-black text-slate-900 tracking-tighter leading-none">
                            SOUK<span className="text-souk-gold italic">MODERNE</span>
                        </span>
                        <span className="text-[10px] font-bold text-emerald-700 tracking-[0.3em] uppercase leading-none mt-1">Cultures & Arts</span>
                    </div>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden lg:flex items-center gap-1 bg-stone-100/50 p-1.5 rounded-2xl border border-stone-200/40">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`relative flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${isActive(link.path)
                                    ? 'bg-white text-souk-emerald shadow-sm'
                                    : 'text-slate-400 hover:text-slate-600'
                                }`}
                        >
                            {isActive(link.path) && (
                                <motion.div layoutId="nav-bg" className="absolute inset-0 bg-white rounded-xl shadow-sm -z-10" />
                            )}
                            {link.label}
                        </Link>
                    ))}
                </div>

                {/* Actions */}
                <div className="hidden lg:flex items-center gap-4">
                    <Link to="/suivi" className="btn-primary py-3.5 px-8 text-xs tracking-widest uppercase">
                        Commander
                        <ArrowRight size={14} />
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="lg:hidden w-12 h-12 flex items-center justify-center bg-white rounded-xl shadow-md text-souk-emerald"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Nav Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="lg:hidden absolute top-24 left-8 right-8 bg-white/95 backdrop-blur-2xl rounded-[2.5rem] shadow-2xl border border-white/50 p-8 z-[200] overflow-hidden"
                    >
                        <div className="absolute inset-0 zellige-overlay opacity-5 pointer-events-none"></div>
                        <div className="flex flex-col gap-3 relative z-10">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setIsOpen(false)}
                                    className={`flex items-center justify-between px-8 py-5 rounded-[1.5rem] text-sm font-black uppercase tracking-[0.2em] transition-all ${isActive(link.path)
                                            ? 'bg-souk-emerald text-white shadow-xl shadow-emerald-900/20'
                                            : 'text-slate-400 hover:bg-stone-50'
                                        }`}
                                >
                                    <div className="flex items-center gap-4">
                                        <link.icon size={20} />
                                        {link.label}
                                    </div>
                                    {isActive(link.path) && <ArrowRight size={18} />}
                                </Link>
                            ))}
                            <div className="mt-6 pt-6 border-t border-stone-100">
                                <Link to="/suivi" onClick={() => setIsOpen(false)} className="btn-secondary w-full py-5 text-sm uppercase tracking-widest">
                                    Paiement Express
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}

export default Navbar;
