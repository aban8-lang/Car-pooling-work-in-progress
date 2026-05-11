import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Car, Menu, X, Globe, User } from 'lucide-react';
import { useRides } from '../contexts/RideContext';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const Navbar = () => {
    const { currentUser } = useRides();
    const location = useLocation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 10);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Ride', href: '/search' },
        { name: 'Drive', href: '/post-ride' },
        { name: 'About', href: '/#features' },
    ];

    return (
        <nav className={cn(
            "fixed w-full top-0 z-[100] transition-all duration-300",
            scrolled ? "bg-white shadow-md py-3" : "bg-black text-white py-5"
        )}>
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="flex justify-between items-center h-12">
                    {/* Logo */}
                    <div className="flex items-center space-x-12">
                        <Link to="/" className="flex items-center">
                            <span className={cn(
                                "text-2xl font-medium tracking-tight",
                                !scrolled && "text-white"
                            )}>
                                Carpooling
                            </span>
                        </Link>

                        {/* Desktop Menu */}
                        <div className="hidden lg:flex space-x-8 items-center">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.href}
                                    className={cn(
                                        "text-sm font-medium transition-all",
                                        scrolled ? "text-zinc-600 hover:text-black" : "text-zinc-300 hover:text-white"
                                    )}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Desktop Right */}
                    <div className="hidden lg:flex items-center space-x-6">
                        <button className={cn(
                            "flex items-center space-x-2 text-sm font-medium",
                            scrolled ? "text-zinc-600 hover:text-black" : "text-zinc-300 hover:text-white"
                        )}>
                            <Globe className="w-4 h-4" />
                            <span>EN</span>
                        </button>

                        <Link to="/profile" className="flex items-center space-x-2 group">
                             <div className={cn(
                                "w-8 h-8 rounded-full overflow-hidden transition-all",
                                scrolled ? "bg-zinc-100" : "bg-zinc-800"
                             )}>
                                <img 
                                    src={currentUser.avatar} 
                                    className="w-full h-full object-cover" 
                                    alt="Profile" 
                                />
                             </div>
                             <span className={cn(
                                "text-sm font-medium",
                                scrolled ? "text-zinc-900" : "text-white"
                             )}>
                                {currentUser?.name?.split(' ')[0] || 'User'}
                             </span>
                        </Link>

                        {!scrolled && (
                            <Link to="/post-ride" className="bg-white text-black px-4 py-2 rounded-full text-sm font-bold hover:bg-zinc-200 transition-all">
                                Sign up to drive
                            </Link>
                        )}
                    </div>

                    {/* Mobile Menu Toggle */}
                    <div className="lg:hidden flex items-center">
                        <button 
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className={cn(
                                "p-2 transition-all",
                                scrolled ? "text-black" : "text-white"
                            )}
                        >
                            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        className="lg:hidden fixed inset-0 top-[60px] bg-white z-[90] p-6"
                    >
                        <div className="space-y-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.href}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="block text-2xl font-medium text-black hover:bg-zinc-50 p-2 rounded-lg"
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="pt-8 border-t border-zinc-100 space-y-4">
                                <Link
                                    to="/post-ride"
                                    className="block w-full text-center bg-black text-white py-4 rounded-lg font-bold"
                                >
                                    Sign up to drive
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
