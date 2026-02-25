import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ShoppingCart, MessageCircle, Filter, Loader2, Star, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

function Catalogue() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('All');
    const [categories, setCategories] = useState(['All']);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get('https://shaban-shaban-8.app.n8n.cloud/webhook/9d543162-8173-424a-95ec-e538ef0c3c5f');
                const data = Array.isArray(response.data) ? response.data :
                    (response.data?.products || response.data?.data || []);

                setProducts(data);

                const cats = ['All', ...new Set(data.map(p => p.category).filter(Boolean))];
                setCategories(cats);
            } catch (error) {
                console.error("Erreur lors de la récupération des produits", error);
                const mockData = [
                    { id: 1, name: "Pouf en cuir Marrakech", price: 450, category: "Déco", stock: 12, rating: 4.8, image: "https://images.unsplash.com/photo-1596162954151-cd5420914e6d?auto=format&fit=crop&q=80&w=600" },
                    { id: 2, name: "Théière en Argent ciselé", price: 350, category: "Cuisine", stock: 5, rating: 4.9, image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=600" },
                    { id: 3, name: "Tapis Berbère Beni Ourain", price: 2100, category: "Tapis", stock: 2, rating: 5.0, image: "https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&q=80&w=600" },
                    { id: 4, name: "Huile d'Argan Bio 100ml", price: 120, category: "Beauté", stock: 45, rating: 4.7, image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&q=80&w=600" },
                    { id: 5, name: "Lanterne en Cuivre Artisanale", price: 280, category: "Déco", stock: 8, rating: 4.6, image: "https://images.unsplash.com/photo-1533038590840-1cde6e668a91?auto=format&fit=crop&q=80&w=600" },
                    { id: 6, name: "Babouches en Cuir Souple", price: 180, category: "Mode", stock: 20, rating: 4.5, image: "https://images.unsplash.com/photo-1610444583731-9ef020794c1c?auto=format&fit=crop&q=80&w=600" }
                ];
                setProducts(mockData);
                setCategories(['All', 'Déco', 'Cuisine', 'Tapis', 'Beauté', 'Mode']);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const filteredProducts = products.filter(p => {
        if (filter === 'All') return true;
        return p.category?.toLowerCase() === filter.toLowerCase();
    });

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <div className="container mx-auto px-4 pt-6 pb-20">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8"
            >
                <div className="max-w-xl">
                    <span className="text-souk-gold font-bold tracking-widest uppercase text-sm mb-3 block">Collection Exclusive</span>
                    <h1 className="text-5xl font-black m-0 mb-4 leading-tight text-slate-900">
                        Trésors de l'Artisanat <span className="text-souk-emerald italic">Marocain</span>
                    </h1>
                    <p className="text-lg text-slate-600 leading-relaxed">
                        Chaque pièce est unique, façonnée à la main par nos maîtres artisans pour apporter l'âme du Maroc dans votre intérieur.
                    </p>
                </div>

                <div className="flex items-center gap-4 bg-white p-1.5 rounded-full shadow-sm border border-slate-200">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${filter === cat
                                ? 'bg-souk-emerald text-white shadow-md'
                                : 'text-slate-500 hover:text-souk-emerald'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </motion.div>

            {loading ? (
                <div className="flex flex-col items-center justify-center py-32 gap-6">
                    <div className="relative">
                        <Loader2 className="animate-spin text-souk-emerald" size={64} />
                        <div className="absolute inset-0 flex items-center justify-center text-souk-emerald font-black">M</div>
                    </div>
                    <p className="text-slate-400 font-medium tracking-wide">Ouverture des portes du souk...</p>
                </div>
            ) : (
                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10"
                >
                    {filteredProducts.map(product => (
                        <motion.div key={product.id} variants={item} className="souk-card group">
                            <div className="relative aspect-[4/5] overflow-hidden">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute top-4 left-4">
                                    <span className="bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest text-souk-emerald uppercase shadow-sm border border-emerald-50">
                                        {product.category}
                                    </span>
                                </div>
                                {product.stock < 5 && (
                                    <div className="absolute top-4 right-4 animate-pulse">
                                        <span className="bg-souk-crimson text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase">
                                            Dernières unités
                                        </span>
                                    </div>
                                )}
                                {/* Overlay on hover */}
                                <div className="absolute inset-0 bg-souk-emerald/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </div>

                            <div className="p-8">
                                <div className="flex items-center gap-1 mb-3 text-souk-gold">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} size={14} fill={i < Math.floor(product.rating || 5) ? "currentColor" : "none"} strokeWidth={2} />
                                    ))}
                                    <span className="text-xs font-bold text-slate-400 ml-1">{product.rating || "5.0"}</span>
                                </div>

                                <h3 className="text-2xl font-bold mb-2 text-slate-800 tracking-tight group-hover:text-souk-emerald transition-colors">
                                    {product.name}
                                </h3>

                                <div className="flex items-baseline gap-2 mb-8">
                                    <span className="text-3xl font-black text-souk-emerald">{product.price}</span>
                                    <span className="text-sm font-bold text-neutral-400 uppercase tracking-widest">DH</span>
                                </div>

                                <div className="flex flex-col gap-3">
                                    <button
                                        onClick={() => navigate('/suivi')}
                                        className="btn-primary w-full group/btn"
                                    >
                                        Explorer & Acheter
                                        <ShoppingCart size={18} className="transition-transform group-hover/btn:translate-x-1" />
                                    </button>
                                    <Link
                                        to="/chat"
                                        state={{ inquiry: product.name }}
                                        className="flex items-center justify-center gap-2 py-3 rounded-full text-sm font-bold text-slate-500 hover:text-souk-gold transition-colors border border-transparent hover:border-souk-gold/10"
                                    >
                                        <MessageCircle size={18} />
                                        Négocier avec Hassan
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            )}

            {/* Footer CTA */}
            {!loading && (
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="mt-24 p-12 rounded-[3rem] bg-souk-emerald text-white text-center relative overflow-hidden shadow-2xl"
                >
                    <div className="absolute inset-0 zellige-overlay"></div>
                    <div className="relative z-10 max-w-2xl mx-auto">
                        <h2 className="text-3xl font-bold text-white mb-6 font-serif">Vous ne trouvez pas votre bonheur ?</h2>
                        <p className="text-emerald-100 mb-10 text-lg">
                            Hassan peut dénicher pour vous des pièces rares directement auprès des artisans.
                            Dites-lui ce que vous cherchez.
                        </p>
                        <Link to="/chat" className="inline-flex items-center gap-3 bg-white text-souk-emerald px-10 py-4 rounded-full font-black hover:bg-emerald-50 transition-colors">
                            Demander l'impossible
                            <ArrowRight size={20} />
                        </Link>
                    </div>
                </motion.div>
            )}
        </div>
    );
}

export default Catalogue;
