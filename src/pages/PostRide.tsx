import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useRides } from '../contexts/RideContext';
import { 
    MapPin, 
    Calendar, 
    Clock, 
    Car, 
    CheckCircle2, 
    ChevronRight,
    ArrowRight,
    ArrowLeft,
    Minus,
    Plus,
    Smartphone,
    UserCircle2,
    ShieldCheck,
    Briefcase
} from 'lucide-react';
import { cn } from '../lib/utils';
import MapView from '../components/MapView';
import { motion, AnimatePresence } from 'motion/react';

const PostRide = () => {
    const navigate = useNavigate();
    const { postRide } = useRides();
    const [driverStatus, setDriverStatus] = useState('Available Now');
    const [step, setStep] = useState(1);
    const [form, setForm] = useState({
        from: '',
        to: '',
        boardingPoint: '',
        droppingPoint: '',
        date: '',
        time: '',
        price: 450,
        seats: 3,
        vehicleModel: '',
        plate: '',
        preferences: { music: true, smoking: false, pets: false, ladiesOnly: false }
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        postRide({
            ...form,
            ladiesOnly: form.preferences.ladiesOnly,
            boardingPoint: form.boardingPoint,
            droppingPoint: form.droppingPoint,
            seatsLeft: form.seats,
            departureTime: form.time,
            arrivalTime: '21:45',
            avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${Math.random()}`,
            driver: 'You',
            driverId: 'current-user',
            id: Math.random().toString(36).substr(2, 9),
            rating: 5,
            expert: true,
            type: 'Standard',
            aadharVerified: true,
            vehicle: { model: form.vehicleModel, color: 'White', plate: form.plate },
            stops: ['Main Highway']
        });
        navigate('/profile');
    };

    const nextStep = () => setStep(prev => prev + 1);
    const prevStep = () => setStep(prev => prev - 1);

    return (
        <div className="pt-20 min-h-screen bg-white">
            <div className="flex flex-col lg:flex-row h-full min-h-[90vh]">
                {/* Left Side: Info & Benefits */}
                <div className="hidden lg:flex w-1/3 bg-black text-white p-24 flex-col justify-between relative overflow-hidden">
                    <div className="relative z-10">
                        <h1 className="text-5xl font-bold tracking-tight mb-12">Drive when you want, make what you need</h1>
                        <div className="space-y-12">
                            {[
                                { icon: <Clock className="w-6 h-6" />, title: "Set your own schedule", desc: "You're the boss. You can drive with the Carpooling app day or night." },
                                { icon: <Briefcase className="w-6 h-6" />, title: "Make money your way", desc: "You can use your own car and get paid for every trip you complete." },
                                { icon: <ShieldCheck className="w-6 h-6" />, title: "Stay safe while you drive", desc: "We're committed to your safety with 24/7 support and verified riders." }
                            ].map((b, i) => (
                                <div key={i} className="flex gap-6">
                                    <div className="mt-1">{b.icon}</div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2">{b.title}</h3>
                                        <p className="text-zinc-400 text-sm leading-relaxed">{b.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Side: Registration Form */}
                <div className="flex-1 flex flex-col items-center justify-center py-20 px-6">
                    <div className="w-full max-w-xl">
                        <div className="mb-10">
                            <label className="text-xs font-bold text-zinc-500 uppercase mb-3 block">Driver Status</label>
                            <div className="flex bg-zinc-100 p-1.5 rounded-xl">
                                {['Available Now', 'Busy', 'Offline'].map(status => (
                                    <button
                                        key={status}
                                        type="button"
                                        onClick={() => setDriverStatus(status)}
                                        className={cn(
                                            "flex-1 py-3 text-xs font-bold rounded-lg transition-all",
                                            driverStatus === status ? "bg-white shadow-sm text-black" : "text-zinc-500 hover:text-zinc-700"
                                        )}
                                    >
                                        <div className="flex items-center justify-center gap-2">
                                            <div className={cn(
                                                "w-2 h-2 rounded-full",
                                                status === 'Available Now' ? "bg-green-500" :
                                                status === 'Busy' ? "bg-amber-500" : "bg-zinc-400"
                                            )} />
                                            {status}
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="flex items-center space-x-4 mb-12">
                            {step > 1 && (
                                <button onClick={prevStep} className="p-2 -ml-2 hover:bg-zinc-100 rounded-full">
                                    <ArrowLeft className="w-5 h-5" />
                                </button>
                            )}
                            <h2 className="text-3xl font-bold">
                                {step === 1 ? "Sign up to drive" : step === 2 ? "Vehicle details" : "Final step"}
                            </h2>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-8">
                            <AnimatePresence mode="wait">
                                {step === 1 && (
                                    <motion.div 
                                        key="step1"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="space-y-6"
                                    >
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-zinc-500 uppercase">Pickup Location</label>
                                                <input 
                                                    type="text" 
                                                    placeholder="City of origin"
                                                    className="carpool-input w-full"
                                                    value={form.from}
                                                    onChange={e => setForm({...form, from: e.target.value})}
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-zinc-500 uppercase">Destination</label>
                                                <input 
                                                    type="text" 
                                                    placeholder="City of destination"
                                                    className="carpool-input w-full"
                                                    value={form.to}
                                                    onChange={e => setForm({...form, to: e.target.value})}
                                                />
                                            </div>
                                        </div>

                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-zinc-500 uppercase">Boarding Point</label>
                                                <input 
                                                    type="text" 
                                                    placeholder="Specific pickup spot"
                                                    className="carpool-input w-full"
                                                    value={form.boardingPoint}
                                                    onChange={e => setForm({...form, boardingPoint: e.target.value})}
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-zinc-500 uppercase">Dropping Point</label>
                                                <input 
                                                    type="text" 
                                                    placeholder="Specific drop-off spot"
                                                    className="carpool-input w-full"
                                                    value={form.droppingPoint}
                                                    onChange={e => setForm({...form, droppingPoint: e.target.value})}
                                                />
                                            </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-zinc-500 uppercase">Date</label>
                                                <input 
                                                    type="date" 
                                                    className="carpool-input w-full [color-scheme:light]"
                                                    value={form.date}
                                                    onChange={e => setForm({...form, date: e.target.value})}
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-zinc-500 uppercase">Time</label>
                                                <input 
                                                    type="time" 
                                                    className="carpool-input w-full [color-scheme:light]"
                                                    value={form.time}
                                                    onChange={e => setForm({...form, time: e.target.value})}
                                                />
                                            </div>
                                        </div>

                                        <button 
                                            type="button" 
                                            onClick={nextStep}
                                            disabled={!form.from || !form.to || !form.date}
                                            className="w-full carpool-button-black flex items-center justify-center gap-2"
                                        >
                                            Continue <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </motion.div>
                                )}

                                {step === 2 && (
                                    <motion.div 
                                        key="step2"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="space-y-6"
                                    >
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-zinc-500 uppercase">Vehicle Model</label>
                                            <input 
                                                type="text" 
                                                placeholder="e.g. Maruti Suzuki Swift"
                                                className="carpool-input w-full"
                                                value={form.vehicleModel}
                                                onChange={e => setForm({...form, vehicleModel: e.target.value})}
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-zinc-500 uppercase">Registration Plate</label>
                                            <input 
                                                type="text" 
                                                placeholder="e.g. KA 01 AB 1234"
                                                className="carpool-input w-full"
                                                value={form.plate}
                                                onChange={e => setForm({...form, plate: e.target.value})}
                                            />
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="p-4 bg-zinc-50 rounded-lg flex items-center justify-between">
                                                <span className="text-xs font-bold uppercase">Seats</span>
                                                <div className="flex items-center space-x-4">
                                                    <button type="button" onClick={() => setForm({...form, seats: Math.max(1, form.seats - 1)})}><Minus className="w-4 h-4" /></button>
                                                    <span className="text-lg font-bold">{form.seats}</span>
                                                    <button type="button" onClick={() => setForm({...form, seats: Math.min(8, form.seats + 1)})}><Plus className="w-4 h-4" /></button>
                                                </div>
                                            </div>
                                            <div className="p-4 bg-zinc-50 rounded-lg flex items-center justify-between">
                                                <span className="text-xs font-bold uppercase">Price</span>
                                                <div className="flex items-center space-x-2">
                                                    <span className="text-sm font-bold">₹</span>
                                                    <input 
                                                        type="number" 
                                                        className="w-16 bg-transparent border-none p-0 text-lg font-bold outline-none"
                                                        value={form.price}
                                                        onChange={e => setForm({...form, price: parseInt(e.target.value)})}
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <button 
                                            type="button" 
                                            onClick={nextStep}
                                            disabled={!form.vehicleModel || !form.plate}
                                            className="w-full carpool-button-black flex items-center justify-center gap-2"
                                        >
                                            Continue <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </motion.div>
                                )}

                                {step === 3 && (
                                    <motion.div 
                                        key="step3"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="space-y-6"
                                    >
                                        <div className="grid grid-cols-1 gap-4">
                                            {[
                                                { key: 'ladiesOnly', label: 'Female riders preferred', desc: 'Prioritize matches with female riders' },
                                                { key: 'music', label: 'Music enabled', desc: 'Play music during the trip' },
                                                { key: 'smoking', label: 'Smoking allowed', desc: 'Allow smoking inside the vehicle' }
                                            ].map((pref) => (
                                                <button 
                                                    key={pref.key}
                                                    type="button"
                                                    onClick={() => setForm({...form, preferences: {...form.preferences, [pref.key]: !form.preferences[pref.key as keyof typeof form.preferences]}})}
                                                    className={cn(
                                                        "p-4 border-2 rounded-xl text-left transition-all",
                                                        form.preferences[pref.key as keyof typeof form.preferences] ? "border-black bg-zinc-50" : "border-zinc-100"
                                                    )}
                                                >
                                                    <div className="flex justify-between items-center">
                                                        <span className="text-sm font-bold">{pref.label}</span>
                                                        <div className={cn("w-5 h-5 rounded-full border-2 flex items-center justify-center", form.preferences[pref.key as keyof typeof form.preferences] ? "border-black bg-black" : "border-zinc-300")}>
                                                            {form.preferences[pref.key as keyof typeof form.preferences] && <div className="w-2 h-2 bg-white rounded-full"></div>}
                                                        </div>
                                                    </div>
                                                    <p className="text-xs text-zinc-500 mt-1">{pref.desc}</p>
                                                </button>
                                            ))}
                                        </div>

                                        <button 
                                            type="submit" 
                                            className="w-full carpool-button-black flex items-center justify-center gap-2 text-lg py-5"
                                        >
                                            Sign up to drive <CheckCircle2 className="w-5 h-5" />
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PostRide;
