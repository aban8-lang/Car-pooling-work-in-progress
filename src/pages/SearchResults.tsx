import React, { useState, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useRides } from '../contexts/RideContext';
import MapView from '../components/MapView';
import { 
    Info, 
    User, 
    Clock, 
    ChevronRight, 
    Search, 
    ArrowLeft,
    ArrowRight,
    Filter,
    Navigation2,
    Calendar,
    Users,
    CreditCard,
    ShieldCheck,
    Star,
    Music,
    CigaretteOff,
    PawPrint,
    MapPin,
    Heart
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const SearchResults = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { searchRides } = useRides();
    
    const from = searchParams.get('from') || '';
    const to = searchParams.get('to') || '';
    const date = searchParams.get('date') || '';
    const categoryParam = searchParams.get('category') || 'All';
    
    const [selectedRideId, setSelectedRideId] = useState<string | null>(null);
    const [activeCategory, setActiveCategory] = useState(categoryParam);
    const [sortBy, setSortBy] = useState<'price_asc' | 'price_desc' | 'time_asc' | 'time_desc' | ''>('');

    const results = useMemo(() => {
        let rides = [...searchRides(from, to, date)];
        if (activeCategory === 'Verified') rides = rides.filter(r => r.aadharVerified);
        if (activeCategory === 'Ladies') rides = rides.filter(r => r.ladiesOnly);

        if (sortBy === 'price_asc') {
            rides.sort((a, b) => a.price - b.price);
        } else if (sortBy === 'price_desc') {
            rides.sort((a, b) => b.price - a.price);
        } else if (sortBy === 'time_asc') {
            rides.sort((a, b) => a.departureTime.localeCompare(b.departureTime));
        } else if (sortBy === 'time_desc') {
            rides.sort((a, b) => b.departureTime.localeCompare(a.departureTime));
        }

        return rides;
    }, [from, to, date, activeCategory, searchRides, sortBy]);

    const categories = ['All', 'Verified', 'Ladies', 'Fastest'];

    return (
        <div className="pt-0 lg:pt-20 h-screen flex flex-col lg:flex-row bg-white overflow-hidden relative">
            
            {/* Map View - Background on mobile, Right Side on Desktop */}
            <div className="absolute inset-0 lg:relative lg:flex-1 bg-zinc-100 z-0">
                <MapView 
                    from={from} 
                    to={to} 
                    showLiveTracking={!!selectedRideId} 
                    interactive 
                />
                
                {/* Mobile Top Bar */}
                <div className="absolute top-12 left-6 right-6 flex items-center gap-4 z-50 lg:hidden pointer-events-none">
                    <button 
                        onClick={() => navigate('/')} 
                        className="w-12 h-12 bg-white rounded-full shadow-2xl flex items-center justify-center border border-zinc-100 pointer-events-auto"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </button>
                    <div className="bg-white p-4 rounded-2xl shadow-xl flex-1 border border-zinc-100 pointer-events-auto">
                        <div className="flex items-center space-x-3 text-sm font-bold text-black truncate">
                            <Navigation2 className="w-4 h-4 text-zinc-900" /> {to || 'Searching...'}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Drawer Overlay for Mobile / Sidebar for Desktop */}
            <motion.div 
                initial={{ y: '60%' }}
                animate={{ y: selectedRideId ? '40%' : '60%' }}
                className="w-full lg:w-[450px] lg:h-full flex flex-col bg-white lg:border-r border-zinc-100 z-20 absolute lg:relative bottom-0 lg:top-0 rounded-t-[3rem] lg:rounded-none shadow-[0_-20px_50px_rgba(0,0,0,0.1)] lg:shadow-none transition-all duration-500 overflow-hidden"
            >
                {/* Pull Bar Mobile Only */}
                <div className="w-12 h-1.5 bg-zinc-200 rounded-full mx-auto mt-4 mb-2 lg:hidden"></div>
                
                {/* Search / Filter Header */}
                <div className="p-6 border-b border-zinc-100 bg-white">
                    <div className="hidden lg:flex items-center gap-4 mb-6">
                         <button onClick={() => navigate('/')} className="p-2 -ml-2 hover:bg-zinc-100 rounded-full transition-all">
                            <ArrowLeft className="w-5 h-5" />
                        </button>
                        <h2 className="text-xl font-bold">Choose a ride</h2>
                    </div>
                    
                    <div className="space-y-4">
                        <div className="hidden lg:flex items-center space-x-4">
                            <div className="flex flex-col items-center">
                                <div className="w-2 h-2 rounded-full border-2 border-zinc-800 bg-white"></div>
                                <div className="w-[1px] h-6 bg-zinc-300"></div>
                                <div className="w-2 h-2 bg-black"></div>
                            </div>
                            <div className="flex-1 space-y-2">
                                <div className="text-sm font-medium text-black truncate">{from || 'Current Location'}</div>
                                <div className="text-sm font-medium text-black truncate">{to || 'Select Destination'}</div>
                            </div>
                        </div>

                        <div className="flex items-center space-x-3 overflow-x-auto pb-2 no-scrollbar">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setActiveCategory(cat)}
                                    className={cn(
                                        "px-6 py-2.5 rounded-full text-[11px] font-black uppercase tracking-widest transition-all whitespace-nowrap",
                                        activeCategory === cat 
                                            ? "bg-black text-white shadow-lg" 
                                            : "bg-zinc-100 text-zinc-500 hover:bg-zinc-200"
                                    )}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        {/* Sort Options */}
                        <div className="flex items-center space-x-2 pt-2 border-t border-zinc-100">
                            <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mr-2 flex-shrink-0">Sort by</span>
                            <select 
                                value={sortBy} 
                                onChange={(e) => setSortBy(e.target.value as any)}
                                className="bg-zinc-50 border border-zinc-200 text-zinc-700 text-xs font-bold rounded-lg focus:ring-black focus:border-black block w-full p-2 outline-none"
                            >
                                <option value="">Recommended</option>
                                <option value="price_asc">Price: Low to High</option>
                                <option value="price_desc">Price: High to Low</option>
                                <option value="time_asc">Departure: Earliest first</option>
                                <option value="time_desc">Departure: Latest first</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Ride List */}
                <div className="flex-1 overflow-y-auto no-scrollbar pb-32">
                    <div className="px-6 py-4">
                        <div className="space-y-4">
                            {results.length > 0 ? (
                                results.map((ride) => (
                                    <motion.div
                                        key={ride.id}
                                        layout
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        onClick={() => setSelectedRideId(selectedRideId === ride.id ? null : ride.id)}
                                        className={cn(
                                            "w-full flex flex-col p-5 rounded-[2rem] border-2 transition-all cursor-pointer group",
                                            selectedRideId === ride.id 
                                                ? "border-black bg-white shadow-xl scale-[1.02]" 
                                                : "border-transparent bg-zinc-50 hover:bg-zinc-100"
                                        )}
                                    >
                                        <div className="flex items-center justify-between w-full">
                                            <div className="flex items-center space-x-5">
                                                <div className="w-16 h-16 bg-white rounded-2xl overflow-hidden flex items-center justify-center p-2 shadow-sm group-hover:scale-105 transition-transform">
                                                    <img 
                                                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${ride.driver.split(' ')[0]}`} 
                                                        className="w-full h-full" 
                                                        alt="Driver" 
                                                    />
                                                </div>
                                                <div className="text-left">
                                                    <div className="flex items-center space-x-2 mb-1">
                                                        <span className="text-lg font-black tracking-tight text-black">
                                                            {ride.price < 400 ? 'Go' : ride.price < 600 ? 'Premium' : 'XL'}
                                                        </span>
                                                        <Users className="w-3.5 h-3.5 text-zinc-400" />
                                                        <span className="text-xs text-zinc-400 font-bold">{ride.seatsLeft}</span>
                                                        {ride.ladiesOnly && (
                                                            <div className="bg-pink-50 text-pink-600 text-[8px] font-black uppercase tracking-tighter px-1.5 py-0.5 rounded border border-pink-100 flex items-center gap-1">
                                                                <Heart className="w-2 h-2 fill-pink-600" /> Ladies
                                                            </div>
                                                        )}
                                                        {ride.aadharVerified && (
                                                            <ShieldCheck className="w-3.5 h-3.5 text-blue-500" />
                                                        )}
                                                    </div>
                                                    <div className="flex items-center space-x-2">
                                                        <span className="text-[10px] bg-zinc-200 text-zinc-600 px-2 py-0.5 rounded font-black tracking-widest uppercase">{ride.departureTime} dep</span>
                                                        <span className="text-xs text-zinc-400 font-bold flex items-center gap-1">
                                                            <Star className="w-3 h-3 fill-zinc-400" /> {ride.rating}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-xl font-black text-black">₹{ride.price}</div>
                                                <div className="text-[10px] text-zinc-400 font-black uppercase tracking-widest mt-1">
                                                    {ride.arrivalTime} arrival
                                                </div>
                                            </div>
                                        </div>

                                        <AnimatePresence>
                                            {selectedRideId === ride.id && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: 'auto', opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    transition={{ duration: 0.3, ease: 'circOut' }}
                                                    className="overflow-hidden"
                                                >
                                                    <div className="pt-6 mt-6 border-t border-zinc-100 flex flex-col space-y-6">
                                                        {/* Details Grid */}
                                                        <div className="grid grid-cols-2 gap-4">
                                                            <div className="bg-zinc-50 p-4 rounded-2xl border border-zinc-100 flex flex-col justify-center">
                                                                <div className="flex items-center gap-2 mb-1">
                                                                    <MapPin className="w-3 h-3 text-zinc-400" />
                                                                    <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Pickup</p>
                                                                </div>
                                                                <p className="font-bold text-xs truncate">{ride.boardingPoint || ride.from}</p>
                                                                <div className="flex items-center gap-2 mb-1 mt-3 pt-3 border-t border-zinc-200">
                                                                    <MapPin className="w-3 h-3 text-zinc-400" />
                                                                    <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Drop</p>
                                                                </div>
                                                                <p className="font-bold text-xs truncate">{ride.droppingPoint || ride.to}</p>
                                                            </div>
                                                            <div className="space-y-4">
                                                                <div className="bg-zinc-50 p-4 rounded-2xl border border-zinc-100">
                                                                    <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-1">Vehicle</p>
                                                                    <p className="font-bold text-sm leading-none">{ride.vehicle.model}</p>
                                                                </div>
                                                                <div className="bg-zinc-50 p-4 rounded-2xl border border-zinc-100">
                                                                    <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-1">Driver</p>
                                                                    <p className="font-bold text-sm leading-none">{ride.driver}</p>
                                                                </div>
                                                            </div>
                                                        </div>

                                                        {/* Preferences */}
                                                        <div>
                                                            <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-3">Preferences</p>
                                                            <div className="flex items-center gap-3">
                                                                <div className={cn(
                                                                    "p-2 rounded-xl flex items-center gap-2",
                                                                    ride.preferences.music ? "bg-green-50 text-green-600" : "bg-zinc-100 text-zinc-400"
                                                                )}>
                                                                    <Music className="w-4 h-4" />
                                                                    <span className="text-[10px] font-bold">Music</span>
                                                                </div>
                                                                <div className={cn(
                                                                    "p-2 rounded-xl flex items-center gap-2",
                                                                    ride.preferences.pets ? "bg-green-50 text-green-600" : "bg-zinc-100 text-zinc-400"
                                                                )}>
                                                                    <PawPrint className="w-4 h-4" />
                                                                    <span className="text-[10px] font-bold">Pets</span>
                                                                </div>
                                                                <div className={cn(
                                                                    "p-2 rounded-xl flex items-center gap-2",
                                                                    !ride.preferences.smoking ? "bg-green-50 text-green-600" : "bg-zinc-100 text-zinc-400"
                                                                )}>
                                                                    <CigaretteOff className="w-4 h-4" />
                                                                    <span className="text-[10px] font-bold">No Smoking</span>
                                                                </div>
                                                            </div>
                                                        </div>

                                                        <div className="bg-zinc-900 text-white p-4 rounded-2xl flex items-center justify-between">
                                                            <div className="flex items-center gap-3">
                                                                <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                                                                    <Info className="w-4 h-4" />
                                                                </div>
                                                                <span className="text-xs font-bold">Instant Confirmation</span>
                                                            </div>
                                                            <ArrowRight className="w-4 h-4" />
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>
                                ))
                            ) : (
                                <div className="text-center py-20">
                                    <Search className="w-16 h-16 text-zinc-100 mx-auto mb-6" />
                                    <p className="text-zinc-500 font-bold uppercase tracking-widest text-xs">No rides available</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Confirm Action Sheet */}
                <AnimatePresence>
                    {selectedRideId && (
                        <motion.div 
                            initial={{ y: 200 }}
                            animate={{ y: 0 }}
                            exit={{ y: 200 }}
                            className="bg-white border-t border-zinc-100 p-8 pb-12 lg:pb-8 shadow-[0_-20px_50px_rgba(0,0,0,0.15)] z-[60]"
                        >
                            <div className="flex items-center justify-between mb-8">
                                <div className="flex items-center space-x-4">
                                    <div className="w-14 h-14 bg-zinc-50 rounded-2xl flex items-center justify-center border border-zinc-100">
                                        <CreditCard className="w-6 h-6 text-black" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-black uppercase tracking-widest text-zinc-400 mb-1">Payment</p>
                                        <h4 className="font-bold text-zinc-900">Personal • 4242</h4>
                                    </div>
                                </div>
                                <button className="text-xs font-black uppercase tracking-widest text-black underline">Update</button>
                            </div>
                            <button 
                                onClick={() => navigate(`/ride/${selectedRideId}`)}
                                className="w-full carpool-button-black py-6 text-2xl tracking-tight font-black flex items-center justify-center gap-4 group"
                            >
                                Confirm Carpooling <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
};

export default SearchResults;
