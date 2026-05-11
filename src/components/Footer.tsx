import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Globe } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-black text-white pt-24 pb-12">
            <div className="max-w-7xl mx-auto px-6">
                <div className="mb-16">
                    <Link to="/" className="text-3xl font-bold tracking-tight">Carpooling</Link>
                    <p className="mt-8 text-sm hover:underline cursor-pointer">Visit Help Center</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 mb-20">
                    <div>
                        <h4 className="font-bold mb-6 text-lg">Company</h4>
                        <ul className="space-y-4 text-sm text-zinc-400">
                            <li><a href="#" className="hover:text-white transition-all">About us</a></li>
                            <li><a href="#" className="hover:text-white transition-all">Our offerings</a></li>
                            <li><a href="#" className="hover:text-white transition-all">Newsroom</a></li>
                            <li><a href="#" className="hover:text-white transition-all">Investors</a></li>
                            <li><a href="#" className="hover:text-white transition-all">Blog</a></li>
                            <li><a href="#" className="hover:text-white transition-all">Careers</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-6 text-lg">Products</h4>
                        <ul className="space-y-4 text-sm text-zinc-400">
                            <li><a href="#" className="hover:text-white transition-all">Ride</a></li>
                            <li><a href="#" className="hover:text-white transition-all">Drive</a></li>
                            <li><a href="#" className="hover:text-white transition-all">Eat</a></li>
                            <li><a href="#" className="hover:text-white transition-all">Carpooling for Business</a></li>
                            <li><a href="#" className="hover:text-white transition-all">Carpooling Freight</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-6 text-lg">Global citizenship</h4>
                        <ul className="space-y-4 text-sm text-zinc-400">
                            <li><a href="#" className="hover:text-white transition-all">Safety</a></li>
                            <li><a href="#" className="hover:text-white transition-all">Diversity and Inclusion</a></li>
                            <li><a href="#" className="hover:text-white transition-all">Sustainability</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-6 text-lg">Travel</h4>
                        <ul className="space-y-4 text-sm text-zinc-400">
                            <li><a href="#" className="hover:text-white transition-all">Airports</a></li>
                            <li><a href="#" className="hover:text-white transition-all">Cities</a></li>
                        </ul>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-zinc-900">
                    <div className="flex space-x-12">
                        <a href="#" className="flex items-center gap-2 text-xs hover:text-zinc-400 transition-all font-bold tracking-widest"><Facebook className="w-4 h-4" /> </a>
                        <a href="#" className="flex items-center gap-2 text-xs hover:text-zinc-400 transition-all font-bold tracking-widest"><Twitter className="w-4 h-4" /> </a>
                        <a href="#" className="flex items-center gap-2 text-xs hover:text-zinc-400 transition-all font-bold tracking-widest"><Instagram className="w-4 h-4" /> </a>
                        <a href="#" className="flex items-center gap-2 text-xs hover:text-zinc-400 transition-all font-bold tracking-widest"><Globe className="w-4 h-4" /> English</a>
                    </div>
                    
                    <div className="flex flex-wrap gap-8 text-[10px] text-zinc-500 font-bold uppercase tracking-widest">
                        <p>© 2024 Carpooling Technologies Inc.</p>
                        <a href="#" className="hover:text-white">Privacy</a>
                        <a href="#" className="hover:text-white">Accessibility</a>
                        <a href="#" className="hover:text-white">Terms</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
