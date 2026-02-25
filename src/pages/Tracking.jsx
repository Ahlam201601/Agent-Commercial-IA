import React, { useState } from 'react';
import { Search, Package, Truck, CheckCircle, Clock, AlertCircle, MapPin, CreditCard, User, Mail, Phone, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function Tracking() {
    const [orderId, setOrderId] = useState('');
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [activeTab, setActiveTab] = useState('checkout'); // 'tracking' or 'checkout'

    const handleTrack = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setStatus(null);

        try {
            await new Promise(resolve => setTimeout(resolve, 1500));
            setStatus({
                id: orderId || "#SOUK-88291",
                currentStep: 2,
                lastUpdate: "Il y a 2 heures - En transit vers Casablanca",
                estimatedDelivery: "28 Février 2026",
                steps: [
                    { title: "Confirmée", date: "22 Fév", done: true },
                    { title: "En traitement", date: "23 Fév", done: true },
                    { title: "Expédiée", date: "24 Fév", done: true },
                    { title: "Livrée", date: "Prévu le 28", done: false },
                ]
            });
        } catch (err) {
            setError("Désolé, nous n'avons pas pu trouver de commande avec ces informations.");
        } finally {
            setLoading(false);
        }
    };

    const steps = [
        { id: 0, label: "Confirmée", icon: CheckCircle },
        { id: 1, label: "En traitement", icon: Clock },
        { id: 2, label: "Expédiée", icon: Truck },
        { id: 3, label: "Livrée", icon: Package },
    ];

    return (
        <div className="container mx-auto px-4 pt-6 pb-24 max-w-6xl">
            <div className="text-center mb-16">
                <h1 className="text-5xl font-black mb-6 tracking-tight">Espace <span className="text-souk-gold italic">Client</span></h1>

                {/* Tab Switcher */}
                <div className="flex justify-center mt-10">
                    <div className="bg-white p-1.5 rounded-2xl shadow-sm border border-stone-200 inline-flex">
                        <button
                            onClick={() => setActiveTab('checkout')}
                            className={`px-8 py-3 rounded-xl font-bold transition-all flex items-center gap-2 ${activeTab === 'checkout' ? 'bg-souk-emerald text-white shadow-lg' : 'text-stone-400 hover:text-stone-600'}`}
                        >
                            <CreditCard size={18} />
                            Finaliser l'achat
                        </button>
                        <button
                            onClick={() => setActiveTab('tracking')}
                            className={`px-8 py-3 rounded-xl font-bold transition-all flex items-center gap-2 ${activeTab === 'tracking' ? 'bg-souk-emerald text-white shadow-lg' : 'text-stone-400 hover:text-stone-600'}`}
                        >
                            <Search size={18} />
                            Suivre ma commande
                        </button>
                    </div>
                </div>
            </div>

            <AnimatePresence mode="wait">
                {activeTab === 'checkout' ? (
                    <motion.div
                        key="checkout"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="grid grid-cols-1 lg:grid-cols-3 gap-12"
                    >
                        {/* Form Section */}
                        <div className="lg:col-span-2 space-y-8">
                            <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-stone-100">
                                <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                                    <User className="text-souk-gold" />
                                    Informations de Livraison
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase text-slate-400 tracking-widest ml-1">Nom Complet</label>
                                        <div className="relative">
                                            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-300" size={18} />
                                            <input type="text" className="w-full pl-12 pr-6 py-4 rounded-2xl bg-stone-50 border-none focus:ring-2 focus:ring-souk-emerald/10 outline-none font-medium" placeholder="Ex: Ahmed Alaoui" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase text-slate-400 tracking-widest ml-1">Email</label>
                                        <div className="relative">
                                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-300" size={18} />
                                            <input type="email" className="w-full pl-12 pr-6 py-4 rounded-2xl bg-stone-50 border-none focus:ring-2 focus:ring-souk-emerald/10 outline-none font-medium" placeholder="ahmed@exemple.com" />
                                        </div>
                                    </div>
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="text-xs font-black uppercase text-slate-400 tracking-widest ml-1">Adresse de Livraison</label>
                                        <div className="relative">
                                            <MapPin className="absolute left-4 top-4 text-stone-300" size={18} />
                                            <textarea className="w-full pl-12 pr-6 py-4 rounded-2xl bg-stone-50 border-none focus:ring-2 focus:ring-souk-emerald/10 outline-none font-medium h-32" placeholder="Numéro, rue, quartier, ville..."></textarea>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-stone-100">
                                <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                                    <CreditCard className="text-souk-gold" />
                                    Mode de Paiement
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <label className="relative flex items-center gap-4 p-5 rounded-2xl border-2 border-souk-emerald bg-emerald-50/30 cursor-pointer">
                                        <input type="radio" name="payment" defaultChecked className="w-5 h-5 accent-souk-emerald" />
                                        <div>
                                            <p className="font-bold text-slate-800">Paiement à la livraison</p>
                                            <p className="text-xs text-emerald-600 font-medium italic">Le plus utilisé au Maroc</p>
                                        </div>
                                    </label>
                                    <label className="relative flex items-center gap-4 p-5 rounded-2xl border-2 border-stone-100 hover:border-stone-200 cursor-pointer opacity-60">
                                        <input type="radio" name="payment" className="w-5 h-5 accent-stone-300" />
                                        <div>
                                            <p className="font-bold text-slate-400">Carte Bancaire / PayPal</p>
                                            <p className="text-xs text-stone-400">Bientôt disponible</p>
                                        </div>
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* Summary Sidebar */}
                        <div className="space-y-6">
                            <div className="bg-souk-emerald text-white p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 zellige-overlay"></div>
                                <h3 className="text-xl font-bold mb-6 relative z-10">Résumé de la Commande</h3>
                                <div className="space-y-4 mb-8 relative z-10">
                                    <div className="flex justify-between text-emerald-100 font-medium">
                                        <span>Articles (2)</span>
                                        <span>730 DH</span>
                                    </div>
                                    <div className="flex justify-between text-emerald-100 font-medium">
                                        <span>Livraison</span>
                                        <span className="text-souk-gold font-bold">Gratuite</span>
                                    </div>
                                    <div className="pt-4 border-t border-white/10 flex justify-between">
                                        <span className="text-lg font-bold">Total</span>
                                        <span className="text-2xl font-black">730 DH</span>
                                    </div>
                                </div>
                                <button className="w-full bg-white text-souk-emerald py-4 rounded-xl font-black text-sm flex items-center justify-center gap-3 hover:translate-y-[-2px] transition-transform active:translate-y-[0px] shadow-lg">
                                    COMMANDER MAINTENANT
                                    <ChevronRight size={18} />
                                </button>
                                <p className="text-[10px] text-center mt-6 text-emerald-300 font-medium tracking-wide uppercase">Paiement 100% sécurisé via Hassan</p>
                            </div>

                            <div className="bg-amber-50 border border-amber-100 p-6 rounded-3xl">
                                <p className="text-amber-800 text-sm font-medium leading-relaxed italic">
                                    "Votre satisfaction n'est pas négociable. Si le produit ne vous plaît pas, nous le reprenons sans frais."
                                </p>
                                <p className="text-amber-600 text-xs font-bold mt-3 text-right">- Hassan</p>
                            </div>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="tracking"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="max-w-4xl mx-auto"
                    >
                        <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-stone-100 mb-12 flex flex-col items-center">
                            <h2 className="text-2xl font-bold mb-8 italic">Où se trouve votre trésor ?</h2>
                            <form onSubmit={handleTrack} className="w-full flex flex-col md:flex-row gap-4">
                                <input
                                    type="text"
                                    required
                                    placeholder="Numéro de commande (#SOUK-...)"
                                    className="flex-grow px-8 py-5 rounded-2xl bg-stone-50 border-none focus:ring-2 focus:ring-souk-gold/10 outline-none font-bold placeholder-stone-400"
                                    value={orderId}
                                    onChange={(e) => setOrderId(e.target.value)}
                                />
                                <button
                                    type="submit"
                                    className="bg-souk-gold text-white px-10 py-5 rounded-2xl font-black flex items-center justify-center gap-3 shadow-lg shadow-amber-900/20"
                                >
                                    {loading ? <Clock className="animate-spin" /> : <Search />}
                                    Suivre
                                </button>
                            </form>
                        </div>

                        {status && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="bg-souk-emerald rounded-[3rem] p-12 text-white shadow-2xl relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-64 h-64 zellige-overlay opacity-10"></div>

                                <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6 border-b border-white/10 pb-10">
                                    <div>
                                        <p className="text-emerald-200 text-xs font-black uppercase tracking-[0.2em] mb-3">Commande {status.id}</p>
                                        <h2 className="text-4xl font-black font-serif">Arrivée le {status.estimatedDelivery}</h2>
                                        <p className="text-emerald-100 mt-2 font-medium opacity-80">{status.lastUpdate}</p>
                                    </div>
                                    <div className="bg-white/10 px-6 py-4 rounded-2xl border border-white/20 backdrop-blur-sm">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-emerald-300 mb-1">Status</p>
                                        <p className="text-xl font-bold">{steps[status.currentStep].label}</p>
                                    </div>
                                </div>

                                <div className="relative z-10 flex flex-col md:flex-row justify-between gap-12 relative mt-4">
                                    {/* Desktop Progress Line */}
                                    <div className="hidden md:block absolute top-8 left-12 right-12 h-0.5 bg-white/10 -z-10">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${(status.currentStep / (steps.length - 1)) * 100}%` }}
                                            transition={{ duration: 1.5, ease: "easeInOut" }}
                                            className="h-full bg-souk-gold shadow-[0_0_10px_rgba(180,83,9,0.5)]"
                                        ></motion.div>
                                    </div>

                                    {steps.map((step) => {
                                        const Icon = step.icon;
                                        const isCompleted = step.id <= status.currentStep;
                                        const isCurrent = step.id === status.currentStep;

                                        return (
                                            <div key={step.id} className="flex md:flex-col items-center gap-6 md:gap-4 flex-1 text-center">
                                                <div className={`w-16 h-16 rounded-full flex items-center justify-center border-2 transition-all duration-700 ${isCompleted
                                                        ? 'bg-souk-gold border-white text-white shadow-xl shadow-amber-900/40'
                                                        : 'bg-emerald-950/40 border-emerald-800 text-emerald-800'
                                                    } ${isCurrent ? 'scale-125 ring-8 ring-white/5' : ''}`}>
                                                    <Icon size={24} />
                                                </div>
                                                <div className="text-left md:text-center">
                                                    <p className={`text-sm font-black mb-1 transition-colors duration-700 ${isCompleted ? 'text-white' : 'text-emerald-800'}`}>
                                                        {step.label}
                                                    </p>
                                                    <p className="text-[10px] text-emerald-300 font-black uppercase tracking-tighter">
                                                        {status.steps[step.id].date}
                                                    </p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </motion.div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default Tracking;
