import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
    MapPin, 
    ArrowRight, 
    Car, 
    Package, 
    Clock3,
    ChevronRight,
    Map,
    History,
    Star,
    Plus,
    Gift,
    Heart,
    ShieldCheck
} from 'lucide-react';
import { cn } from '../lib/utils';
import MapView from '../components/MapView';

const Home = () => {
    const navigate = useNavigate();
    const [search, setSearch] = useState({ from: '', to: '', date: new Date().toISOString().split('T')[0] });

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        navigate(`/search?from=${search.from}&to=${search.to}&date=${search.date}`);
    };

    const services = [
        { name: 'Ride', icon: <Car className="w-8 h-8" />, color: 'bg-zinc-100', img: 'https://images.unsplash.com/photo-1554672408-730436b60dde?w=400&q=80' },
        { name: 'Package', icon: <Package className="w-8 h-8" />, color: 'bg-zinc-100', img: 'https://images.unsplash.com/photo-1586769852836-bc069f19e1b6?w=400&q=80' },
        { name: 'Intercity', icon: <MapPin className="w-8 h-8" />, color: 'bg-zinc-100', img: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400&q=80' },
    ];

    const recentPlaces = [
        { name: 'Terminal 1', address: 'Delhi Airport, Palam', icon: <Clock3 className="w-4 h-4" /> },
        { name: 'Work', address: 'Cyber City, Gurugram', icon: <History className="w-4 h-4" /> },
        { name: 'Home', address: 'Vasant Kunj, South Delhi', icon: <Star className="w-4 h-4" /> },
    ];

    return (
        <div className="bg-white min-h-screen pb-24">
            {/* App-like Header Section (Map Background) */}
            <div className="relative h-[45vh] lg:h-[50vh] overflow-hidden">
                <div className="absolute inset-0 grayscale contrast-[1.1] brightness-[0.95]">
                    <MapView from="Delhi" to="Delhi Airport" interactive={false} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-white"></div>
                
                {/* Floating Search Bar */}
                <div className="absolute bottom-6 left-6 right-6 lg:left-1/2 lg:-translate-x-1/2 lg:max-w-2xl z-20">
                    <motion.div 
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="bg-white p-5 rounded-[2.5rem] shadow-[0_15px_40px_rgba(0,0,0,0.15)] border border-zinc-100"
                    >
                        <form onSubmit={handleSearch} className="flex flex-col space-y-4">
                            <div className="flex items-center space-x-4 bg-zinc-100/80 px-6 py-4 rounded-full transition-all focus-within:bg-white focus-within:ring-2 focus-within:ring-black">
                                <MapPin className="w-5 h-5 text-zinc-400" />
                                <input 
                                    type="text" 
                                    placeholder="Where to?" 
                                    className="bg-transparent border-none outline-none text-lg font-bold w-full placeholder:text-zinc-400"
                                    value={search.to}
                                    onChange={e => setSearch({...search, to: e.target.value})}
                                    required
                                />
                                <div className="flex items-center space-x-2 border-l border-zinc-300 pl-4 h-6">
                                    <Clock3 className="w-4 h-4 text-black" />
                                    <span className="text-sm font-bold">Now</span>
                                </div>
                            </div>
                        </form>
                    </motion.div>
                </div>
            </div>

            {/* Main Content Areas */}
            <div className="max-w-7xl mx-auto px-6 pt-12">
                
                {/* Service Grid - Like Carpooling App */}
                <div className="grid grid-cols-3 gap-4 mb-12">
                    {services.map((service, i) => (
                        <motion.button
                            key={i}
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: i * 0.1 }}
                            onClick={() => navigate('/search')}
                            className="flex flex-col items-center bg-zinc-50 rounded-2xl p-4 transition-all hover:bg-zinc-100 group border border-zinc-100"
                        >
                            <div className="w-16 h-16 mb-3 rounded-xl overflow-hidden shadow-sm group-hover:scale-110 transition-transform">
                                <img src={service.img} className="w-full h-full object-cover" alt={service.name} />
                            </div>
                            <span className="text-xs font-bold uppercase tracking-widest">{service.name}</span>
                        </motion.button>
                    ))}
                </div>

                {/* Suggestions Section */}
                <div className="mb-12">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold">Suggestions</h2>
                        <button className="text-sm font-bold text-black border-b border-black">See all</button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                        <button 
                            onClick={() => navigate('/search?category=Ladies')}
                            className="relative h-48 bg-pink-100 rounded-[2.5rem] p-8 overflow-hidden group border border-pink-200"
                        >
                            <div className="relative z-10 text-left">
                                <div className="bg-white/50 backdrop-blur-sm w-fit px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-pink-600 mb-3 border border-pink-200">Safety First</div>
                                <h3 className="text-2xl font-black text-pink-900 leading-tight">Ladies Only<br/>Pools</h3>
                                <div className="mt-6 flex items-center gap-2 group-hover:gap-4 transition-all">
                                    <span className="text-sm font-bold text-pink-900 border-b-2 border-pink-900">Browse Ladies Pool</span>
                                    <ArrowRight className="w-4 h-4 text-pink-900" />
                                </div>
                            </div>
                            <Heart className="absolute -right-8 -bottom-8 w-48 h-48 text-pink-200/50 -rotate-12 group-hover:scale-110 transition-transform duration-500" />
                        </button>
                        <button 
                            onClick={() => navigate('/search?category=Verified')}
                            className="relative h-48 bg-zinc-900 rounded-[2.5rem] p-8 overflow-hidden group border border-zinc-800"
                        >
                            <div className="relative z-10 text-left">
                                <div className="bg-white/10 backdrop-blur-sm w-fit px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-3 border border-white/10">Trust Score</div>
                                <h3 className="text-2xl font-black text-white leading-tight">Verified<br/>Professional Hub</h3>
                                <div className="mt-6 flex items-center gap-2 group-hover:gap-4 transition-all text-white">
                                    <span className="text-sm font-bold border-b-2 border-white">Find Trusted Drivers</span>
                                    <ArrowRight className="w-4 h-4" />
                                </div>
                            </div>
                            <ShieldCheck className="absolute -right-8 -bottom-8 w-48 h-48 text-white/5 -rotate-12 group-hover:scale-110 transition-transform duration-500" />
                        </button>
                    </div>
                    
                    <div className="flex flex-col space-y-4">
                        {recentPlaces.map((place, i) => (
                            <button 
                                key={i}
                                onClick={() => navigate(`/search?to=${place.name}`)}
                                className="flex items-center space-x-6 p-4 rounded-2xl hover:bg-zinc-50 transition-all border border-transparent hover:border-zinc-100 group"
                            >
                                <div className="w-12 h-12 bg-zinc-100 rounded-full flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors">
                                    {place.icon}
                                </div>
                                <div className="flex-1 text-left">
                                    <h4 className="text-base font-bold">{place.name}</h4>
                                    <p className="text-sm text-zinc-500 font-medium">{place.address}</p>
                                </div>
                                <ChevronRight className="w-5 h-5 text-zinc-300" />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Promotional Banner */}
                <div className="bg-blue-600 rounded-[2.5rem] p-10 text-white relative overflow-hidden group mb-12 shadow-2xl shadow-blue-500/20">
                    <div className="relative z-10 max-w-sm">
                        <h3 className="text-3xl font-bold mb-4 leading-tight">Travel comfortably with Carpooling Premier</h3>
                        <p className="text-blue-100 mb-8 font-medium">Top-rated drivers and high-quality cars for your special trips.</p>
                        <button className="bg-white text-black px-8 py-4 rounded-full font-bold text-sm tracking-widest uppercase shadow-xl hover:scale-105 transition-transform">Book Premier</button>
                    </div>
                    <Car className="absolute -right-12 -bottom-12 w-80 h-80 text-white/10 rotate-12 group-hover:scale-110 transition-transform duration-500" />
                    <Gift className="absolute top-8 right-8 w-12 h-12 text-blue-300 animate-bounce" />
                </div>

                {/* More Ways to Use Carpooling */}
                <div className="mb-12">
                     <h2 className="text-2xl font-bold mb-8">More ways to use Carpooling</h2>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex items-center gap-6 p-8 bg-zinc-50 rounded-[2rem] border border-zinc-100 group cursor-pointer hover:bg-zinc-100 transition-all">
                            <div className="flex-1">
                                <h3 className="text-xl font-bold mb-2">Reserve a ride</h3>
                                <p className="text-sm text-zinc-500 font-medium mb-6">Plan your trip ahead of time for peace of mind.</p>
                                <button className="carpool-button-black py-2 px-6">Explore</button>
                            </div>
                            <div className="w-32 h-32 bg-white rounded-3xl shadow-sm flex items-center justify-center p-4">
                                <Clock3 className="w-16 h-16 text-black" />
                            </div>
                        </div>
                        <div className="flex items-center gap-6 p-8 bg-zinc-50 rounded-[2rem] border border-zinc-100 group cursor-pointer hover:bg-zinc-100 transition-all">
                            <div className="flex-1">
                                <h3 className="text-xl font-bold mb-2">Safety Toolkit</h3>
                                <p className="text-sm text-zinc-500 font-medium mb-6">Your security is our top priority everywhere.</p>
                                <button className="carpool-button-black py-2 px-6">Details</button>
                            </div>
                            <div className="w-32 h-32 bg-white rounded-3xl shadow-sm flex items-center justify-center p-4">
                                <Map className="w-16 h-16 text-black" />
                            </div>
                        </div>
                     </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
