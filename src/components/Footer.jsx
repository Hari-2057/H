import React from 'react';
import { Activity, Github, Twitter, Instagram, Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="relative z-10 border-t border-slate-200 py-16 px-6 mt-20 bg-white">
            <div className="container mx-auto max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    <div className="md:col-span-2">
                        <div className="flex items-center gap-3 mb-6">
                            <Activity className="text-emerald-500 w-8 h-8" />
                            <span className="text-2xl font-bold text-slate-900 uppercase tracking-wider">HealthCare</span>
                        </div>
                        <p className="text-slate-600 max-w-md text-lg leading-relaxed">
                            Pioneering modern healthcare through AI-driven diagnostic solutions and person-centered medical support.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-slate-900 font-bold mb-6 text-sm uppercase tracking-widest">Connect</h4>
                        <div className="flex gap-4">
                            {[Twitter, Instagram, Github].map((Icon, idx) => (
                                <a key={idx} href="#" className="p-3 rounded-xl bg-slate-50 text-slate-400 hover:text-emerald-500 hover:bg-emerald-50 transition-all duration-300">
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-slate-900 font-bold mb-6 text-sm uppercase tracking-widest">Office</h4>
                        <p className="text-slate-600 leading-loose">
                            240803.ad@rmkec.ac.in<br />
                            +91 63018 65775
                        </p>
                    </div>
                </div>

                <div className="border-t border-slate-100 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-sm">
                    <p>&copy; 2025 HealthCare Services. Digital Excellence by Tech Club.</p>
                    <div className="flex items-center gap-1">
                        Made with <Heart className="w-4 h-4 text-rose-500 fill-rose-500" /> for a healthier world.
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
