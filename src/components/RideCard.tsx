import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Star, Zap, Leaf, ArrowRight, User, MapPin, Clock } from 'lucide-react';
import { Ride } from '../types';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface RideCardProps {
    ride: Ride;
    index: number;
}

const RideCard: React.FC<RideCardProps> = ({ ride, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="group"
        >
            <Link 
                to={`/ride/${ride.id}`} 
                className="block bg-white hover:bg-zinc-50 p-6 rounded-2xl border border-zinc-100 shadow-sm transition-all duration-300 relative overflow-hidden"
            >
                <div className="flex flex-col md:flex-row justify-between gap-6">
                    {/* Route Info */}
                    <div className="flex-1">
                        <div className="flex items-start">
                            <div className="flex flex-col items-center mr-4 mt-1">
                                <div className="w-2 h-2 rounded-full border-2 border-black bg-white"></div>
                                <div className="w-[1px] h-8 bg-zinc-200 my-1"></div>
                                <div className="w-2 h-2 bg-black"></div>
                            </div>
                            <div className="flex-1 space-y-4">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <div className="flex items-center space-x-2">
                                            <span className="text-lg font-bold text-black">{ride.departureTime}</span>
                                            <span className="text-xs text-zinc-400">•</span>
                                            <span className="text-xs font-medium text-zinc-500 truncate">{ride.from}</span>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-xl font-bold text-black">₹{ride.price}</div>
                                        <div className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">Personal</div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex items-center space-x-2">
                                        <span className="text-lg font-bold text-zinc-400">{ride.arrivalTime}</span>
                                        <span className="text-xs text-zinc-400">•</span>
                                        <span className="text-xs font-medium text-zinc-400 truncate">{ride.to}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between mt-6 pt-6 border-t border-zinc-50">
                    <div className="flex items-center space-x-4">
                        <div className="relative">
                            <div className="w-10 h-10 rounded-full overflow-hidden border border-zinc-100">
                                <img src={ride.avatarUrl} alt={ride.driver} className="w-full h-full object-cover" />
                            </div>
                            {ride.aadharVerified && (
                                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-blue-600 rounded-full border-2 border-white flex items-center justify-center">
                                    <ShieldCheck className="w-2 h-2 text-white" />
                                </div>
                            )}
                        </div>
                        <div>
                            <h4 className="text-sm font-bold text-black">{ride.driver}</h4>
                            <div className="flex items-center space-x-2">
                                <Star className="w-3 h-3 fill-black text-black" />
                                <span className="text-xs font-bold">{ride.rating}</span>
                                <span className="text-xs text-zinc-400">•</span>
                                <span className="text-xs text-zinc-500">{ride.vehicle.model}</span>
                            </div>
                        </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-zinc-300 group-hover:text-black group-hover:translate-x-1 transition-all" />
                </div>
            </Link>
        </motion.div>
    );
};

export default RideCard;
