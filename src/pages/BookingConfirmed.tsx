import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useRides } from '../contexts/RideContext';
import { Check, ArrowRight, Car, MapPin, Share2, Calendar, Clock, CreditCard } from 'lucide-react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import MapView from '../components/MapView';

const BookingConfirmed = () => {
    const { id } = useParams();
    const { rides } = useRides();
    const ride = rides.find(r => r.id === id);

    useEffect(() => {
        const duration = 2 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 45, spread: 360, ticks: 100, zIndex: 0 };
        
        const interval: any = setInterval(function() {
            const timeLeft = animationEnd - Date.now();
            if (timeLeft <= 0) return clearInterval(interval);
            const particleCount = 70 * (timeLeft / duration);
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: Math.random(), y: Math.random() - 0.2 }, colors: ['#000000', '#ffffff', '#3b82f6'] }));
        }, 250);

        return () => clearInterval(interval);
    }, []);

    if (!ride) return null;

    return (
        <div className="pt-24 pb-24 min-h-screen bg-white">
            <div className="max-w-xl mx-auto px-6">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center"
                >
                    {/* Success Icon */}
                    <div className="w-24 h-24 bg-black rounded-full flex items-center justify-center mx-auto mb-10 shadow-2xl">
                        <Check className="text-white w-10 h-10 stroke-[3px]" />
                    </div>

                    <h1 className="text-5xl font-bold tracking-tight text-black mb-4">You're all set!</h1>
                    <p className="text-zinc-500 font-medium text-lg leading-relaxed mb-12">
                        Your ride from {ride.from} to {ride.to} is confirmed. Driver {ride.driver} is on the way.
                    </p>

                    {/* Trip Summary Card */}
                    <div className="bg-zinc-50 rounded-[2.5rem] p-8 text-left border border-zinc-100 mb-12">
                        <div className="flex justify-between items-center mb-8 border-b border-zinc-200 pb-8">
                            <div>
                                <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-1">Estimated Arrival</h3>
                                <p className="text-2xl font-bold text-black">{ride.arrivalTime}</p>
                            </div>
                            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                                <Car className="w-8 h-8 text-black" />
                            </div>
                        </div>

                        <div className="space-y-8">
                            <div className="flex items-start gap-6">
                                <div className="flex flex-col items-center mt-1">
                                    <div className="w-2.5 h-2.5 rounded-full border-2 border-black bg-white"></div>
                                    <div className="w-[1.5px] h-10 bg-zinc-300 my-1"></div>
                                    <div className="w-2.5 h-2.5 bg-black"></div>
                                </div>
                                <div className="flex-1 space-y-6">
                                    <div>
                                        <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Pickup</p>
                                        <p className="text-lg font-bold">{ride.from}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Dropoff</p>
                                        <p className="text-lg font-bold">{ride.to} • {ride.date}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-200">
                                <div className="flex items-center gap-3">
                                    <CreditCard className="w-5 h-5 text-zinc-400" />
                                    <div>
                                        <p className="text-[10px] font-bold text-zinc-400 uppercase">Payment</p>
                                        <p className="text-sm font-bold">Personal • ₹{ride.price}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Car className="w-5 h-5 text-zinc-400" />
                                    <div>
                                        <p className="text-[10px] font-bold text-zinc-400 uppercase">Vehicle</p>
                                        <p className="text-sm font-bold">{ride.vehicle.model}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Link to={`/ride/${ride.id}`} className="carpool-button-black flex items-center justify-center gap-2 py-5 text-lg">
                            Track Trip <ArrowRight className="w-5 h-5" />
                        </Link>
                        <button className="carpool-button-white flex items-center justify-center gap-2 py-5 text-lg">
                            <Share2 className="w-5 h-5" /> Share Status
                        </button>
                    </div>

                    <Link to="/profile" className="inline-block mt-12 text-zinc-400 hover:text-black font-bold uppercase tracking-widest text-xs transition-all border-b border-transparent hover:border-black pb-1">
                        View Trip Receipts
                    </Link>
                </motion.div>
            </div>
        </div>
    );
};

export default BookingConfirmed;
