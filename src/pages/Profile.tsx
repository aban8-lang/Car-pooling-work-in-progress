import React from 'react';
import { Link } from 'react-router-dom';
import { useRides } from '../contexts/RideContext';
import { 
    CheckCircle2, 
    Star, 
    ShieldCheck, 
    Smartphone, 
    Mail, 
    CreditCard, 
    Car,
    Clock,
    Wallet,
    MapPin,
    ArrowRight,
    ChevronRight,
    Settings,
    LogOut,
    HelpCircle,
    Heart,
    TrendingUp
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

const Profile = () => {
    const { currentUser, bookings, rides } = useRides();
    const [activeTab, setActiveTab] = React.useState<'Trips' | 'Settings'>('Trips');

    const upcomingBookings = bookings.filter(b => b.status === 'confirmed');
    const pastBookings = bookings.filter(b => b.status === 'completed');

    return (
        <div className="pt-32 pb-24 min-h-screen bg-white">
            <div className="max-w-4xl mx-auto px-6">
                
                {/* Header Profile Section */}
                <div className="flex flex-col md:flex-row items-center md:items-end justify-between gap-8 mb-16">
                    <div className="flex items-center space-x-8">
                        <div className="relative">
                            <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-zinc-100 shadow-sm">
                                <img src={currentUser.avatar} alt={currentUser.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-black rounded-full flex items-center justify-center border-4 border-white shadow-xl">
                                <Star className="w-4 h-4 fill-white text-white" />
                            </div>
                        </div>
                        <div>
                            <h1 className="text-4xl font-bold tracking-tight text-black">{currentUser.name}</h1>
                            <div className="flex items-center gap-4 mt-2">
                                <span className="bg-zinc-100 px-3 py-1 rounded-full text-xs font-bold">{currentUser.stats.rating} Rating</span>
                                <span className="text-zinc-500 text-xs font-medium">Joined 2024</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <button className="p-3 bg-zinc-100 rounded-full hover:bg-zinc-200 transition-all"><Settings className="w-5 h-5" /></button>
                        <button className="p-3 bg-zinc-100 rounded-full hover:bg-zinc-200 transition-all text-red-600"><LogOut className="w-5 h-5" /></button>
                    </div>
                </div>

                {/* Quick Info Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
                     <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-100">
                        <Wallet className="w-6 h-6 mb-8" />
                        <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-1">Wallet</h3>
                        <p className="text-2xl font-bold">₹{currentUser.balance.toLocaleString('en-IN')}</p>
                     </div>
                     <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-100">
                        <Car className="w-6 h-6 mb-8" />
                        <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-1">Trips</h3>
                        <p className="text-2xl font-bold">{currentUser.stats.ridesTaken + currentUser.stats.ridesGiven}</p>
                     </div>
                     <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-100">
                        <TrendingUp className="w-6 h-6 mb-8 text-green-500" />
                        <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-1">CO₂ Saved</h3>
                        <p className="text-2xl font-bold text-green-600">{currentUser.stats.co2Saved || '85.2'}kg</p>
                     </div>
                     <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-100">
                        <Heart className="w-6 h-6 mb-8 text-pink-500 fill-pink-500" />
                        <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-1">Impact</h3>
                        <p className="text-2xl font-bold">12 Trees</p>
                     </div>
                </div>

                {/* Tabs */}
                <div className="flex space-x-12 border-b border-zinc-100 mb-12">
                    {['Trips', 'Settings'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab as any)}
                            className={cn(
                                "pb-4 text-sm font-bold uppercase tracking-widest transition-all relative",
                                activeTab === tab ? "text-black" : "text-zinc-400"
                            )}
                        >
                            {tab}
                            {activeTab === tab && (
                                <motion.div layoutId="profile-tab-underline" className="absolute bottom-0 w-full h-[3px] bg-black" />
                            )}
                        </button>
                    ))}
                </div>

                {/* Content Section */}
                <div className="space-y-8">
                    {activeTab === 'Trips' ? (
                        <>
                            {upcomingBookings.length > 0 && (
                                <div className="space-y-4">
                                    <h3 className="text-xl font-bold">Upcoming</h3>
                                    {upcomingBookings.map((booking) => {
                                        const ride = rides.find(r => r.id === booking.rideId);
                                        if (!ride) return null;
                                        return (
                                            <div key={booking.id} className="bg-white border-2 border-black p-6 rounded-2xl flex justify-between items-center group cursor-pointer hover:bg-zinc-50 transition-all">
                                                <div className="flex items-center space-x-6">
                                                    <div className="w-16 h-16 bg-zinc-100 rounded-xl flex items-center justify-center">
                                                        <Car className="w-8 h-8" />
                                                    </div>
                                                    <div>
                                                        <h4 className="text-xl font-bold">{ride.to}</h4>
                                                        <p className="text-sm text-zinc-500 font-medium">{ride.date} • {ride.departureTime}</p>
                                                    </div>
                                                </div>
                                                <div className="flex items-center space-x-6">
                                                    <div className="text-right">
                                                        <div className="text-lg font-bold">₹{booking.price}</div>
                                                        <div className="text-xs text-black font-bold uppercase">Confirmed</div>
                                                    </div>
                                                    <Link to={`/ride/${ride.id}`} className="p-3 bg-black text-white rounded-full"><ArrowRight className="w-5 h-5" /></Link>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}

                            <div className="space-y-4 pt-12">
                                <h3 className="text-xl font-bold">Past Trips</h3>
                                {pastBookings.length > 0 ? (
                                    pastBookings.map((booking) => {
                                        const ride = rides.find(r => r.id === booking.rideId);
                                        if (!ride) return null;
                                        return (
                                            <div key={booking.id} className="flex items-center justify-between p-6 hover:bg-zinc-50 rounded-2xl transition-all cursor-pointer border border-transparent hover:border-zinc-100">
                                                <div className="flex items-center space-x-6">
                                                    <div className="w-12 h-12 bg-zinc-100 rounded-full flex items-center justify-center text-zinc-400">
                                                        <MapPin className="w-5 h-5" />
                                                    </div>
                                                    <div>
                                                        <h4 className="text-lg font-bold">{ride.to}</h4>
                                                        <p className="text-xs text-zinc-500 font-medium">{ride.date} • ₹{booking.price}</p>
                                                    </div>
                                                </div>
                                                <ChevronRight className="w-5 h-5 text-zinc-300" />
                                            </div>
                                        );
                                    })
                                ) : (
                                    <div className="py-20 text-center border-2 border-dashed border-zinc-100 rounded-[2.5rem]">
                                         <Clock className="w-12 h-12 text-zinc-200 mx-auto mb-4" />
                                         <p className="text-zinc-500 text-sm">No trip history yet.</p>
                                         <Link to="/" className="text-black font-bold border-b border-black text-sm mt-4 inline-block">Book your first ride</Link>
                                    </div>
                                )}
                            </div>
                        </>
                    ) : (
                        <div className="space-y-6 max-w-2xl">
                             {[
                                { icon: <UserCircle2 className="w-6 h-6" />, title: 'Account Settings', desc: 'Manage your profile information and preferences' },
                                { icon: <ShieldCheck className="w-6 h-6" />, title: 'Privacy & Security', desc: 'Trusted device management and login alerts' },
                                { icon: <HelpCircle className="w-6 h-6" />, title: 'Support', desc: 'Get help with your trips or account' },
                             ].map((item, i) => (
                                <button key={i} className="w-full flex items-center justify-between p-6 bg-zinc-50 rounded-2xl hover:bg-zinc-100 transition-all">
                                    <div className="flex items-center space-x-6">
                                        <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center">
                                            {item.icon}
                                        </div>
                                        <div className="text-left">
                                            <h4 className="font-bold">{item.title}</h4>
                                            <p className="text-xs text-zinc-500">{item.desc}</p>
                                        </div>
                                    </div>
                                    <ChevronRight className="w-5 h-5 text-zinc-300" />
                                </button>
                             ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const UserCircle2 = ({ className }: { className?: string }) => (
    <svg 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        className={className}
    >
        <path d="M18 20a6 6 0 0 0-12 0" />
        <circle cx="12" cy="10" r="4" />
        <circle cx="12" cy="12" r="10" />
    </svg>
);

export default Profile;
