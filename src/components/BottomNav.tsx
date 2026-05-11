import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, ClipboardList, User, Wallet } from 'lucide-react';
import { cn } from '../lib/utils';

const BottomNav = () => {
    const location = useLocation();
    
    const tabs = [
        { name: 'Home', icon: Home, path: '/' },
        { name: 'Activity', icon: ClipboardList, path: '/profile' },
        { name: 'Wallet', icon: Wallet, path: '/wallet' },
        { name: 'Account', icon: '/profile', isProfile: true },
    ];

    return (
        <nav className="fixed bottom-0 left-0 right-0 z-[100] lg:hidden bg-white border-t border-zinc-100 px-6 pb-6 pt-3 flex justify-between items-center shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
            <Link to="/" className={cn(
                "flex flex-col items-center gap-1",
                location.pathname === '/' ? "text-black" : "text-zinc-400"
            )}>
                <Home className="w-6 h-6" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Home</span>
            </Link>
            
            <Link to="/profile" className={cn(
                "flex flex-col items-center gap-1",
                location.pathname === '/profile' ? "text-black" : "text-zinc-400"
            )}>
                <ClipboardList className="w-6 h-6" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Activity</span>
            </Link>

            <Link to="/wallet" className={cn(
                "flex flex-col items-center gap-1",
                location.pathname === '/wallet' ? "text-black" : "text-zinc-400"
            )}>
                <Wallet className="w-6 h-6" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Wallet</span>
            </Link>

            <Link to="/profile" className={cn(
                "flex flex-col items-center gap-1",
                location.pathname === '/profile' ? "text-black" : "text-zinc-400"
            )}>
                <User className="w-6 h-6" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Account</span>
            </Link>
        </nav>
    );
};

export default BottomNav;
