import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useRides } from '../contexts/RideContext';
import { cn } from '../lib/utils';
import MapView from '../components/MapView';
import { 
    Clock, 
    ShieldCheck, 
    Star, 
    MessageCircle, 
    ArrowLeft,
    CreditCard,
    Send,
    X,
    Shield,
    Phone,
    Share2,
    Calendar,
    Car,
    Users,
    MapPin
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';

const RideDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { rides, bookRide, bookings, sendMessage, chatHistory } = useRides();
    
    const [isBooking, setIsBooking] = useState(false);
    const [selectedSeats, setSelectedSeats] = useState(1);
    const [isChatOpen, setIsChatOpen] = useState(false);
    const [chatMsg, setChatMsg] = useState('');
    const [showSafetyMenu, setShowSafetyMenu] = useState(false);
    const [showRating, setShowRating] = useState(false);
    const [userRating, setUserRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [isRated, setIsRated] = useState(false);

    const ride = rides.find(r => r.id === id);
    const activeBooking = bookings.find(b => b.rideId === id && b.status === 'confirmed');

    if (!ride) {
        return (
            <div className="h-screen flex items-center justify-center bg-white flex-col gap-4">
                <div className="w-16 h-16 bg-zinc-100 rounded-full flex items-center justify-center">
                    <X className="w-8 h-8 text-zinc-400" />
                </div>
                <p className="font-bold text-zinc-500">Ride not found</p>
                <button onClick={() => navigate('/')} className="carpool-button-black">Go Home</button>
            </div>
        );
    }

    const currentChat = chatHistory[ride.id] || [];

    const handleBook = () => {
        setIsBooking(true);
        setTimeout(() => {
            bookRide(ride, selectedSeats);
            confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#000000', '#ffffff', '#3b82f6']
            });
            navigate(`/confirmed/${ride.id}`);
        }, 1500);
    };

    const handleSend = () => {
        if (!chatMsg.trim()) return;
        sendMessage(ride.id, chatMsg);
        setChatMsg('');
    };

    const handleCompleteSimulation = () => {
        // Simulate the ride ending
        setShowRating(true);
    };

    const handleSubmitRating = () => {
        setIsRated(true);
        setTimeout(() => {
            setShowRating(false);
            navigate('/');
        }, 2000);
    };

    return (
        <div className="h-screen relative overflow-hidden bg-white select-none">
            {/* Full Height Map */}
            <div className="absolute inset-0 z-0 grayscale contrast-[1.1]">
                <MapView 
                    from={ride.from} 
                    to={ride.to} 
                    showLiveTracking={!!activeBooking} 
                    interactive 
                />
            </div>

            {/* Status Bar Floating Header */}
            <div className="absolute top-0 left-0 right-0 z-[60] bg-gradient-to-b from-white/80 to-transparent p-6 pt-12 flex items-center justify-between pointer-events-none">
                <button 
                    onClick={() => navigate(-1)} 
                    className="w-12 h-12 bg-white rounded-full shadow-2xl flex items-center justify-center hover:bg-zinc-50 transition-all border border-zinc-100 pointer-events-auto"
                >
                    <ArrowLeft className="w-5 h-5" />
                </button>
                <div className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-xl border border-white/50 pointer-events-auto text-center">
                    <p className="text-[10px] font-bold tracking-widest uppercase text-zinc-500 mb-0.5">Route</p>
                    <p className="text-xs font-bold truncate max-w-[120px]">{ride.from} to {ride.to}</p>
                </div>
                <div className="w-12 h-12 bg-white rounded-full shadow-2xl flex items-center justify-center border border-zinc-100 pointer-events-auto">
                    <Share2 className="w-5 h-5" />
                </div>
            </div>

            {/* Bottom Sheet - App Style */}
            <motion.div 
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                drag="y"
                dragConstraints={{ top: 0, bottom: 200 }}
                onDragEnd={(_, info) => { if (info.offset.y > 100) navigate(-1); }}
                className="absolute inset-x-0 bottom-0 z-50 bg-white rounded-t-[3rem] shadow-[0_-20px_50px_rgba(0,0,0,0.15)] border-t border-zinc-100"
            >
                {/* Pull Bar */}
                <div className="w-12 h-1.5 bg-zinc-200 rounded-full mx-auto mt-4 mb-2"></div>
                
                <div className="p-8 pb-32 lg:pb-12">
                    {activeBooking ? (
                        <div className="space-y-6">
                            {/* Driver Floating Detail */}
                            <div className="flex justify-between items-center bg-zinc-50 p-6 rounded-[2rem]">
                                <div className="flex items-center space-x-5">
                                    <div className="relative">
                                        <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-xl">
                                            <img src={ride.avatarUrl} alt={ride.driver} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-black rounded-full flex items-center justify-center shadow-lg border-2 border-white">
                                            <Star className="w-3 h-3 fill-white text-white" />
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <h3 className="text-2xl font-black tracking-tight">{ride.driver}</h3>
                                            <ShieldCheck className="w-5 h-5 text-blue-600" />
                                        </div>
                                        <p className="text-sm font-bold text-zinc-500 uppercase tracking-tighter">★ {ride.rating} • {ride.vehicle.model}</p>
                                        <span className="inline-block mt-3 bg-zinc-200 px-4 py-1.5 rounded-lg text-[11px] font-black tracking-widest">{ride.vehicle.plate}</span>
                                    </div>
                                </div>
                                <div className="flex flex-col space-y-3">
                                    <button 
                                        onClick={() => setIsChatOpen(true)}
                                        className="w-14 h-14 bg-white border border-zinc-200 rounded-2xl flex items-center justify-center shadow-sm hover:scale-105 active:scale-95 transition-all"
                                    >
                                        <MessageCircle className="w-6 h-6" />
                                    </button>
                                    <button 
                                        onClick={() => setShowSafetyMenu(true)}
                                        className="w-14 h-14 bg-white border border-zinc-200 rounded-2xl flex items-center justify-center shadow-sm hover:scale-105 active:scale-95 transition-all"
                                    >
                                        <Shield className="w-6 h-6 text-blue-600" />
                                    </button>
                                </div>
                            </div>

                            {/* Trip Status */}
                            <div className="flex items-center justify-between py-2">
                                <div>
                                    <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1">Status</p>
                                    <div className="text-xl font-bold flex items-center gap-2">Arriving in 4 mins <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div></div>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1">Price</p>
                                    <p className="text-xl font-bold">₹{activeBooking.price}</p>
                                    <p className="text-[10px] font-bold text-zinc-400">For {activeBooking.seats} {activeBooking.seats === 1 ? 'seat' : 'seats'}</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-3">
                                <button className="w-full carpool-button-black py-5 text-xl tracking-wide">Track Live Move</button>
                                <button 
                                    onClick={handleCompleteSimulation}
                                    className="w-full bg-zinc-100 text-zinc-500 py-3 rounded-2xl text-xs font-bold uppercase tracking-widest hover:bg-zinc-200 transition-all"
                                >
                                    Force Trip Complete (Simulate)
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-8">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h2 className="text-5xl font-black tracking-tighter mb-2">₹{ride.price * selectedSeats}</h2>
                                    <div className="flex flex-col space-y-1">
                                        <div className="flex items-center space-x-2 text-zinc-500">
                                            <Clock className="w-4 h-4" />
                                            <span className="text-sm font-bold">{ride.departureTime} Departure</span>
                                        </div>
                                        {ride.boardingPoint && (
                                            <div className="flex items-center space-x-2 text-zinc-400">
                                                <MapPin className="w-3 h-3" />
                                                <span className="text-[10px] font-bold uppercase tracking-widest">{ride.boardingPoint}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="w-16 h-16 bg-zinc-100 rounded-2xl flex items-center justify-center mb-2">
                                        <Car className="w-8 h-8" />
                                    </div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Carpooling Go</p>
                                    <p className="text-[10px] font-bold text-zinc-500 mt-1">{selectedSeats} {selectedSeats === 1 ? 'Seat' : 'Seats'}</p>
                                </div>
                            </div>

                            {/* Seat Selector */}
                            <div className="bg-zinc-50 p-6 rounded-[2rem] border border-zinc-100">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                                            <Users className="w-6 h-6 text-zinc-600" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold">Book seats</h4>
                                            <p className="text-xs text-zinc-500 font-medium">{ride.seatsLeft} available</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-6 bg-white p-2 rounded-2xl shadow-sm border border-zinc-100">
                                        <button 
                                            onClick={() => setSelectedSeats(Math.max(1, selectedSeats - 1))}
                                            disabled={selectedSeats <= 1}
                                            className="w-10 h-10 flex items-center justify-center rounded-xl bg-zinc-50 text-xl font-bold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-zinc-100 active:scale-95 transition-all"
                                        >
                                            −
                                        </button>
                                        <span className="text-xl font-black min-w-[20px] text-center">{selectedSeats}</span>
                                        <button 
                                            onClick={() => setSelectedSeats(Math.min(ride.seatsLeft, selectedSeats + 1))}
                                            disabled={selectedSeats >= ride.seatsLeft}
                                            className="w-10 h-10 flex items-center justify-center rounded-xl bg-zinc-50 text-xl font-bold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-zinc-100 active:scale-95 transition-all"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Details Grid */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-6 bg-zinc-50 rounded-[2rem] border border-zinc-100 flex flex-col justify-center">
                                    <p className="text-[10px] font-black tracking-widest uppercase text-zinc-400 mb-1">Pickup From</p>
                                    <p className="font-bold text-sm leading-tight mb-2">{ride.boardingPoint || ride.from}</p>
                                    <p className="text-[10px] font-black tracking-widest uppercase text-zinc-400 mb-1 border-t border-zinc-200 pt-2">Dropping At</p>
                                    <p className="font-bold text-sm leading-tight">{ride.droppingPoint || ride.to}</p>
                                </div>
                                <div className="p-6 bg-zinc-50 rounded-[2rem] border border-zinc-100">
                                    <Calendar className="w-5 h-5 mb-4 text-zinc-400" />
                                    <p className="text-[10px] font-black tracking-widest uppercase text-zinc-400 mb-1">Date</p>
                                    <p className="font-bold">{ride.date}</p>
                                </div>
                                <div className="p-6 bg-zinc-50 rounded-[2rem] border border-zinc-100">
                                    <CreditCard className="w-5 h-5 mb-4 text-zinc-400" />
                                    <p className="text-[10px] font-black tracking-widest uppercase text-zinc-400 mb-1">Payment</p>
                                    <p className="font-bold">Visa •••• 4242</p>
                                </div>
                            </div>

                            <div className="bg-blue-50/50 p-6 rounded-[2rem] flex items-center gap-5 border border-blue-100">
                                <ShieldCheck className="w-8 h-8 text-blue-600" />
                                <div>
                                    <h4 className="font-bold text-blue-900 leading-none mb-1 text-base">Safety first, always</h4>
                                    <p className="text-xs font-medium text-blue-700/70">Aadhar verified driver with 4.8+ rating.</p>
                                </div>
                            </div>

                            <button 
                                onClick={handleBook}
                                disabled={isBooking || ride.seatsLeft === 0}
                                className="w-full carpool-button-black py-6 text-2xl flex items-center justify-center gap-4 group disabled:cursor-not-allowed disabled:bg-zinc-100 disabled:text-zinc-400"
                            >
                                {isBooking ? (
                                    <div className="w-6 h-6 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
                                ) : ride.seatsLeft === 0 ? (
                                    "Sold Out"
                                ) : (
                                    <>Reserve Carpool <ArrowLeft className="w-8 h-8 rotate-180 group-hover:translate-x-2 transition-transform" /></>
                                )}
                            </button>
                        </div>
                    )}
                </div>
            </motion.div>

            {/* Chat Overlay */}
            <AnimatePresence>
                {isChatOpen && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-end justify-center"
                    >
                        <motion.div 
                            initial={{ y: '100%' }}
                            animate={{ y: 0 }}
                            exit={{ y: '100%' }}
                            className="bg-white w-full max-w-xl rounded-t-[3rem] overflow-hidden shadow-2xl flex flex-col h-[85vh]"
                        >
                            <div className="p-8 border-b border-zinc-100 flex items-center justify-between">
                                <div className="flex items-center space-x-5">
                                    <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-zinc-100 shadow-md">
                                        <img src={ride.avatarUrl} className="w-full h-full object-cover" alt="" />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-black">{ride.driver}</h4>
                                        <p className="text-xs text-green-600 font-black tracking-widest uppercase">Online & Driving</p>
                                    </div>
                                </div>
                                <button onClick={() => setIsChatOpen(false)} className="w-12 h-12 bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center rounded-full transition-all">
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto p-8 space-y-6 no-scrollbar bg-white/50">
                                {currentChat.length === 0 ? (
                                    <div className="h-full flex flex-col items-center justify-center text-center text-zinc-300">
                                        <MessageCircle className="w-20 h-20 mb-6 opacity-10" />
                                        <p className="text-sm font-bold uppercase tracking-widest">Start the conversation</p>
                                    </div>
                                ) : (
                                    currentChat.map((msg) => (
                                        <div key={msg.id} className={cn("flex flex-col", msg.sender === 'user' ? "items-end" : "items-start")}>
                                            <div className={cn(
                                                "max-w-[85%] px-6 py-4 rounded-[1.5rem] shadow-sm text-base font-medium",
                                                msg.sender === 'user' ? "bg-black text-white rounded-br-none" : "bg-zinc-100 text-black rounded-bl-none"
                                            )}>
                                                {msg.text}
                                            </div>
                                            <span className="mt-2 text-[10px] text-zinc-400 font-black uppercase tracking-tighter mx-2">{msg.timestamp}</span>
                                        </div>
                                    ))
                                )}
                            </div>

                            <div className="p-8 pb-12 border-t border-zinc-100 bg-white">
                                <div className="flex space-x-4">
                                    <input 
                                        type="text" 
                                        value={chatMsg}
                                        onChange={e => setChatMsg(e.target.value)}
                                        placeholder="Type a message..." 
                                        className="flex-1 bg-zinc-100 rounded-2xl px-6 py-4 text-base font-medium focus:outline-none focus:ring-2 focus:ring-black transition-all"
                                        onKeyDown={e => e.key === 'Enter' && handleSend()}
                                    />
                                    <button 
                                        onClick={handleSend}
                                        className="w-16 h-16 bg-black text-white rounded-2xl flex items-center justify-center hover:bg-zinc-800 active:scale-95 transition-all shadow-xl"
                                    >
                                        <Send className="w-7 h-7 ml-1" />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Safety Menu Modal */}
            <AnimatePresence>
                {showSafetyMenu && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[110] bg-black/60 flex items-end justify-center p-4 backdrop-blur-sm"
                    >
                        <motion.div 
                            initial={{ y: '100%' }}
                            animate={{ y: 0 }}
                            exit={{ y: '100%' }}
                            className="bg-white w-full max-w-xl rounded-t-[3rem] p-8 pb-12"
                        >
                            <div className="flex items-center space-x-4 mb-8">
                                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                                    <Shield className="w-6 h-6 text-blue-600" />
                                </div>
                                <h3 className="text-2xl font-bold">Safety Toolkit</h3>
                                <button onClick={() => setShowSafetyMenu(false)} className="ml-auto p-2 hover:bg-zinc-100 rounded-full">
                                    <X className="w-6 h-6" />
                                </button>
                            </div>
                            
                            <div className="space-y-4">
                                <button className="w-full p-6 flex items-center space-x-6 border border-zinc-100 rounded-2xl hover:bg-zinc-50 transition-all text-left">
                                    <div className="w-12 h-12 bg-zinc-100 rounded-xl flex items-center justify-center">
                                        <Phone className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold">Contact emergency services</h4>
                                        <p className="text-sm text-zinc-500">Call local authorities (112 or 100)</p>
                                    </div>
                                </button>
                                <button className="w-full p-6 flex items-center space-x-6 border border-zinc-100 rounded-2xl hover:bg-zinc-50 transition-all text-left">
                                    <div className="w-12 h-12 bg-zinc-100 rounded-xl flex items-center justify-center">
                                        <ShieldCheck className="w-6 h-6 text-blue-600" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold">Carpooling Safety Line</h4>
                                        <p className="text-sm text-zinc-500">Speak with a safety agent directly</p>
                                    </div>
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Post-Ride Rating Modal */}
            <AnimatePresence>
                {showRating && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-md flex items-center justify-center p-6"
                    >
                        <motion.div 
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            className="bg-white w-full max-w-sm rounded-[3rem] overflow-hidden shadow-2xl"
                        >
                            <div className="p-10 text-center">
                                {!isRated ? (
                                    <>
                                        <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-6 border-4 border-zinc-50 shadow-xl">
                                            <img src={ride.avatarUrl} alt="" className="w-full h-full object-cover" />
                                        </div>
                                        <h3 className="text-2xl font-black mb-2">Rate your ride</h3>
                                        <p className="text-zinc-500 text-sm font-medium mb-10 leading-relaxed">How was your trip with <span className="font-bold text-black">{ride.driver.split(' ')[0]}</span>?</p>

                                        {/* Stars */}
                                        <div className="flex justify-center gap-3 mb-12">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <button
                                                    key={star}
                                                    onMouseEnter={() => setHoverRating(star)}
                                                    onMouseLeave={() => setHoverRating(0)}
                                                    onClick={() => setUserRating(star)}
                                                    className="transition-transform active:scale-90"
                                                >
                                                    <Star 
                                                        className={cn(
                                                            "w-10 h-10 transition-colors",
                                                            (hoverRating || userRating) >= star 
                                                                ? "fill-black text-black" 
                                                                : "text-zinc-200"
                                                        )} 
                                                    />
                                                </button>
                                            ))}
                                        </div>

                                        {/* Feedback Tags */}
                                        <div className="flex flex-wrap justify-center gap-2 mb-10">
                                            {['Clean Car', 'Safe Driving', 'Great Music', 'Polite'].map((tag) => (
                                                <span key={tag} className="px-4 py-2 bg-zinc-50 border border-zinc-100 rounded-full text-[10px] font-black uppercase tracking-widest text-zinc-500">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        <button 
                                            onClick={handleSubmitRating}
                                            disabled={userRating === 0}
                                            className={cn(
                                                "w-full py-5 rounded-2xl text-xl font-black transition-all shadow-xl",
                                                userRating > 0 ? "bg-black text-white" : "bg-zinc-100 text-zinc-300 cursor-not-allowed"
                                            )}
                                        >
                                            Submit Review
                                        </button>
                                    </>
                                ) : (
                                    <motion.div 
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="py-12"
                                    >
                                        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-8 border border-green-100">
                                            <ShieldCheck className="w-10 h-10 text-green-600" />
                                        </div>
                                        <h3 className="text-3xl font-black mb-4">Thank you!</h3>
                                        <p className="text-zinc-500 font-bold uppercase tracking-widest text-xs">Your feedback helps us</p>
                                    </motion.div>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default RideDetails;
