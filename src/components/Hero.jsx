import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-royal-900">
            {/* Background Effects: Parallax Image & Gradients */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center bg-no-repeat opacity-30 mix-blend-overlay"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-royal-900/80 via-royal-900/90 to-royal-900"></div>
                <div className="absolute -top-[30%] -left-[10%] w-[70%] h-[70%] bg-blue-600/20 rounded-full blur-[120px]" />
                <div className="absolute top-[20%] -right-[10%] w-[60%] h-[60%] bg-gold-500/10 rounded-full blur-[100px]" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="inline-block mb-6"
                >
                    <span className="py-2 px-4 rounded-full border border-gold-500/30 bg-gold-500/10 text-gold-400 font-mono text-sm tracking-widest uppercase">
                        Riyadh Marriott Hotel
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-6 leading-tight"
                >
                    4<sup className="text-3xl md:text-5xl">th</sup> ANNUAL <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400">
                        FUTURE BANKS
                    </span> <br />
                    <span className="text-gold-500">SUMMIT & AWARDS</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-10 font-light"
                >
                    Digital Innovations Transforming the Kingdom’s Banking Landscape
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-6"
                >
                    <div className="flex items-center gap-3 text-white bg-white/5 backdrop-blur-sm px-6 py-3 rounded-xl border border-white/10">
                        <svg className="w-6 h-6 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                        <span className="font-medium">September 11th - 12th, 2023</span>
                    </div>
                    <button className="px-8 py-4 bg-gold-500 hover:bg-gold-600 text-royal-900 rounded-xl font-bold text-lg transition-all shadow-lg shadow-gold-500/25 transform hover:-translate-y-1">
                        Register Now
                    </button>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
            >
                <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-2">
                    <div className="w-1 h-2 bg-gold-500 rounded-full"></div>
                </div>
            </motion.div>
        </section>
    );
}
