import React from 'react';
import { motion } from 'framer-motion';

export default function WhyAttend() {
    return (
        <section id="why-attend" className="py-24 bg-royal-900 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="relative rounded-3xl overflow-hidden border border-royal-700">
                    {/* Background Image with Overlay */}
                    <div className="absolute inset-0">
                        <img
                            src="https://images.unsplash.com/photo-1544531586-fde5298cdd40?q=80&w=1000&auto=format&fit=crop"
                            alt="Conference Audience"
                            className="w-full h-full object-cover opacity-30"
                        />
                        <div className="absolute inset-0 bg-royal-900/80 mix-blend-multiply"></div>
                    </div>

                    <div className="relative z-10 p-8 md:p-16 text-center max-w-4xl mx-auto">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-5xl font-bold text-white mb-8"
                        >
                            Why <span className="text-gold-500">Attend?</span>
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-gray-200 text-lg md:text-xl mb-12 leading-relaxed font-light"
                        >
                            The 4th Annual Future Banks Summit KSA 2023 will highlight the enabling role of digitalization in reshaping the future of banking. Delegates will experience a power-packed agenda consisting of presentations, panel discussions, and keynotes.
                        </motion.p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left mb-12">
                            {[
                                "Gain knowledge and insights from top industry leaders",
                                "Network with industry peers in a solution-oriented environment",
                                "Discuss significant partnerships and collaborations"
                            ].map((reason, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.4 + (index * 0.1) }}
                                    className="flex flex-col items-center text-center p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:bg-white/10 transition-colors"
                                >
                                    <div className="w-12 h-12 bg-gold-500/20 rounded-full flex items-center justify-center mb-4 text-gold-500">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                    </div>
                                    <span className="text-gray-200 font-medium">{reason}</span>
                                </motion.div>
                            ))}
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-10 py-4 bg-gradient-to-r from-gold-600 to-gold-400 text-royal-900 rounded-full font-bold text-lg shadow-lg shadow-gold-500/30 hover:shadow-gold-500/50 transition-all"
                        >
                            Register Today
                        </motion.button>
                    </div>
                </div>
            </div>
        </section>
    );
}
