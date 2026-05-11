import React from 'react';
import { useRides } from '../contexts/RideContext';
import { 
    Wallet as WalletIcon, 
    ArrowUpRight, 
    ArrowDownLeft, 
    RefreshCcw, 
    Plus, 
    ArrowRight, 
    CreditCard, 
    TrendingUp,
    Gift,
    Shield,
    ChevronRight,
    Search
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

const Wallet = () => {
    const { currentUser } = useRides();

    const transactions = [
        { id: 1, type: 'spent', label: 'Ride to Airport', amount: 450, date: 'May 12, 18:30', method: 'Carpooling Cash' },
        { id: 2, type: 'earned', label: 'Referral Reward', amount: 200, date: 'May 11, 09:12', method: 'Reward' },
        { id: 3, type: 'spent', label: 'Intercity: Pune', amount: 1200, date: 'May 08, 14:00', method: 'Visa •••• 4242' },
        { id: 4, type: 'refund', label: 'Cancelled Ride Refund', amount: 250, date: 'May 05, 11:20', method: 'Carpooling Cash' }
    ];

    return (
        <div className="pt-32 pb-24 min-h-screen bg-white">
            <div className="max-w-5xl mx-auto px-6">
                
                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Left: Balance & Actions */}
                    <div className="flex-1">
                        <h1 className="text-4xl font-bold tracking-tight mb-12">Wallet</h1>
                        
                        <motion.div 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-black text-white p-10 rounded-[2.5rem] shadow-xl relative overflow-hidden mb-12"
                        >
                            <div className="relative z-10">
                                <span className="text-zinc-400 text-sm font-bold uppercase tracking-widest mb-4 block">Carpooling Cash</span>
                                <div className="flex justify-between items-end mb-12">
                                    <h2 className="text-6xl font-bold tracking-tight">₹{currentUser.balance.toLocaleString('en-IN')}</h2>
                                    <button className="bg-white text-black p-3 rounded-full hover:bg-zinc-200 transition-all"><Plus className="w-6 h-6" /></button>
                                </div>
                                <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest">
                                    <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                                    <span>Auto-refill is off</span>
                                    <button className="ml-auto underline">Set up</button>
                                </div>
                            </div>
                        </motion.div>

                        <div className="space-y-4">
                            <h3 className="text-xl font-bold mb-6">Payment Methods</h3>
                            <button className="w-full flex items-center justify-between p-6 bg-zinc-50 rounded-2xl border border-zinc-100 hover:bg-zinc-100 transition-all">
                                <div className="flex items-center gap-6">
                                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center">
                                        <CreditCard className="w-6 h-6" />
                                    </div>
                                    <div className="text-left">
                                        <h4 className="font-bold">Visa •••• 4242</h4>
                                        <p className="text-xs text-zinc-500">Expires 12/26</p>
                                    </div>
                                </div>
                                <ChevronRight className="w-5 h-5 text-zinc-300" />
                            </button>
                            <button className="w-full flex items-center justify-between p-6 bg-zinc-50 rounded-2xl border border-zinc-100 hover:bg-zinc-100 transition-all">
                                <div className="flex items-center gap-6">
                                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center">
                                        <span className="font-bold text-xl italic">GP</span>
                                    </div>
                                    <div className="text-left">
                                        <h4 className="font-bold">Google Pay</h4>
                                        <p className="text-xs text-zinc-500">arjun@okaxis</p>
                                    </div>
                                </div>
                                <ChevronRight className="w-5 h-5 text-zinc-300" />
                            </button>
                            <button className="w-full py-6 text-black font-bold text-sm tracking-widest uppercase border-2 border-dashed border-zinc-100 rounded-2xl hover:border-black transition-all">
                                + Add Payment Method
                            </button>
                        </div>
                    </div>

                    {/* Right: History */}
                    <div className="w-full lg:w-96">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-xl font-bold">Activity</h3>
                            <button className="text-zinc-400 hover:text-black transition-all"><Search className="w-5 h-5" /></button>
                        </div>

                        <div className="space-y-6">
                            {transactions.map((txn, i) => (
                                <div key={i} className="flex items-center justify-between group cursor-pointer">
                                    <div className="flex items-center gap-4">
                                        <div className={cn(
                                            "w-10 h-10 rounded-full flex items-center justify-center",
                                            txn.type === 'spent' ? "bg-zinc-50 text-zinc-400" : "bg-black text-white"
                                        )}>
                                            {txn.type === 'spent' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownLeft className="w-4 h-4" />}
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-bold text-black group-hover:underline">{txn.label}</h4>
                                            <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">{txn.date}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className={cn("text-lg font-bold", txn.type === 'spent' ? "text-zinc-400" : "text-black")}>
                                            {txn.type === 'spent' ? '-' : '+'}₹{txn.amount}
                                        </p>
                                        <p className="text-[10px] text-zinc-300 font-bold uppercase tracking-tighter">{txn.method}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-12 p-8 bg-zinc-50 rounded-3xl border border-zinc-100">
                            <Shield className="w-6 h-6 text-blue-600 mb-4" />
                            <h4 className="font-bold mb-2">Safety & Security</h4>
                            <p className="text-xs text-zinc-500 leading-relaxed">Your payment information is encrypted and protected with Carpooling's high security standards.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Wallet;
