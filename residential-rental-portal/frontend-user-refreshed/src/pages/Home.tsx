import { useState } from 'react';
import { Search, MapPin, Wifi, Shield, Zap, Home, ChevronRight, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

function HomePage() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <div className="min-h-screen bg-kots-dark text-white font-sans selection:bg-kots-gold selection:text-black">
            {/* Navigation */}
            <nav className="fixed w-full z-50 bg-kots-dark/80 backdrop-blur-lg border-b border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-20 items-center">
                        <div className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-kots-gold rounded-lg flex items-center justify-center">
                                <span className="text-kots-dark font-bold text-xl">K</span>
                            </div>
                            <span className="font-bold text-2xl tracking-tight">KOTS<span className="text-kots-gold">.</span></span>
                        </div>

                        <div className="hidden md:flex space-x-8 items-center">
                            <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Locations</a>
                            <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">About</a>
                            <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Contact</a>
                            <Link to="/login" className="px-6 py-2 border border-white/20 rounded-full hover:bg-white hover:text-kots-dark transition-all duration-300 font-medium">
                                Login
                            </Link>
                        </div>

                        <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                            {isMenuOpen ? <X /> : <Menu />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden bg-kots-dark border-b border-white/10 p-4 space-y-4">
                        <a href="#" className="block text-gray-300 hover:text-white">Locations</a>
                        <a href="#" className="block text-gray-300 hover:text-white">About</a>
                        <a href="#" className="block text-gray-300 hover:text-white">Contact</a>
                        <Link to="/login" className="block w-full text-center px-6 py-2 bg-kots-gold text-kots-dark rounded-full font-bold">
                            Login
                        </Link>
                    </div>
                )}
            </nav>

            {/* Hero Section */}
            <div className="relative h-screen flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-40"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-kots-dark via-kots-dark/50 to-transparent"></div>
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-kots-gold/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[400px] h-[400px] bg-white/5 rounded-full blur-3xl"></div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 bg-gradient-to-r from-white via-kots-gold/50 to-white text-transparent bg-clip-text">
                        Live better,<br />
                        not just somewhere.
                    </h1>
                    <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-400 mb-10">
                        Premium managed living spaces designed for the modern generation. No brokerage, fully furnished, and community-driven.
                    </p>

                    <div className="max-w-3xl mx-auto relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-kots-gold/20 to-white/20 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                        <div className="relative flex items-center bg-kots-dark/80 backdrop-blur-xl rounded-full p-2 border border-white/10 shadow-2xl">
                            <div className="flex-shrink-0 pl-4 text-slate-400">
                                <MapPin size={20} />
                            </div>
                            <input
                                type="text"
                                className="flex-grow bg-transparent border-none text-white placeholder-slate-500 px-4 focus:ring-0 focus:outline-none h-12"
                                placeholder="Where do you want to live? (e.g. Koramangala, Indiranagar)"
                            />
                            <button className="flex-shrink-0 bg-kots-gold hover:bg-yellow-500 text-kots-dark font-bold py-3 px-8 rounded-full transition-all flex items-center gap-2">
                                <Search size={18} />
                                <span>Search</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Benefits Grid */}
            <div className="py-24 bg-white/5">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <div className="p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-kots-gold/30 transition-colors group">
                            <div className="w-14 h-14 bg-kots-gold/10 rounded-xl flex items-center justify-center text-kots-gold mb-6 group-hover:scale-110 transition-transform">
                                <Home size={28} />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Fully Furnished</h3>
                            <p className="text-slate-400 leading-relaxed">
                                Move in with just your suitcase. Every apartment comes with premium furniture, appliances, and decor.
                            </p>
                        </div>
                        <div className="p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-kots-gold/30 transition-colors group">
                            <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
                                <Zap size={28} />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Zero Hassle</h3>
                            <p className="text-slate-400 leading-relaxed">
                                Rent covers maintenance, housekeeping, and WiFi. Manage everything through our app.
                            </p>
                        </div>
                        <div className="p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-kots-gold/30 transition-colors group">
                            <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
                                <Shield size={28} />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Tech-Enabled Security</h3>
                            <p className="text-slate-400 leading-relaxed">
                                24/7 security with smart locks, CCTV, and verified community members for your peace of mind.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Featured Properties (Mock) */}
            <div className="py-24 bg-kots-dark">
                <div className="max-w-7xl mx-auto px-4 mb-16 flex justify-between items-end">
                    <div>
                        <h2 className="text-4xl font-bold mb-4">Featured <span className="text-kots-gold">Residences</span></h2>
                        <p className="text-gray-400">Curated spaces in top locations</p>
                    </div>
                    <button className="text-kots-gold hover:text-white transition-colors flex items-center gap-2">View All <ChevronRight size={16} /></button>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto px-4">
                    {[1, 2, 3].map((item) => (
                        <div key={item} className="bg-white/5 rounded-2xl overflow-hidden border border-white/10 hover:border-kots-gold/30 transition-all group">
                            <div className="h-64 bg-gray-700 relative overflow-hidden">
                                <img
                                    src={`https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=800&auto=format&fit=crop&random=${item}`}
                                    alt="Room"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute top-4 right-4 bg-kots-dark/80 backdrop-blur px-3 py-1 rounded-full text-xs font-bold border border-white/10">
                                    AVAILABLE
                                </div>
                            </div>
                            <div className="p-6">
                                <div className="flex items-center gap-2 text-gray-400 mb-2 text-sm">
                                    <MapPin size={14} /> <span>Koramangala, 4th Block</span>
                                </div>
                                <h3 className="text-xl font-bold mb-4">KOTS Signature Suite {item}</h3>
                                <div className="flex gap-4 mb-6">
                                    <div className="flex items-center gap-1 text-sm bg-white/5 px-3 py-1 rounded-full border border-white/5">
                                        <Wifi size={12} /> Fast WiFi
                                    </div>
                                    <div className="flex items-center gap-1 text-sm bg-white/5 px-3 py-1 rounded-full border border-white/5">
                                        <Zap size={12} /> Backup
                                    </div>
                                </div>
                                <div className="flex justify-between items-center pt-4 border-t border-white/10">
                                    <div>
                                        <span className="text-2xl font-bold text-kots-gold">₹25,000</span>
                                        <span className="text-gray-500 text-sm">/month</span>
                                    </div>
                                    <button className="px-4 py-2 bg-white text-kots-dark rounded-lg font-bold hover:bg-kots-gold transition-colors">
                                        View Details
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default HomePage;
