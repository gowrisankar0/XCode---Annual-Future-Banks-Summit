import React from 'react';
import { motion } from 'framer-motion';

export default function Overview() {
    return (
        <section id="overview" className="py-24 bg-royal-800 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Left Column: Text Content with Slide-in Animation */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <h2 className="text-gold-500 font-bold tracking-wider uppercase mb-2">Web Content</h2>
                        <h3 className="text-4xl font-bold text-white mb-6">Event Overview</h3>
                        <div className="space-y-6 text-gray-300 leading-relaxed">
                            <p>
                                The banking industry worldwide is undergoing phenomenal change, giving the banks an opportunity to relook into their existing business models and take a huge leap towards the future.
                            </p>
                            <p>
                                The shift in consumers' digital experience, adoption of next-gen technologies, transformation of customer service to customer engagement, mobile workforce with a need to 'right-size' the branch network are all opportunities for regional banks to seize and accelerate the shift to digital.
                            </p>
                            <p className="border-l-4 border-gold-500 pl-6 italic text-white">
                                The 4th Annual Future Banks Summit KSA 2023 will showcase the latest innovations and practical case studies, along with interactive panel discussions designed to guide the banking sector in KSA.
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="relative"
                    >
                        <div className="absolute -inset-4 bg-gradient-to-r from-gold-500 to-blue-600 rounded-2xl opacity-20 blur-xl"></div>
                        <div className="relative h-full min-h-[400px] rounded-2xl overflow-hidden border border-royal-700 group">
                            <img
                                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1000&auto=format&fit=crop"
                                alt="Banking Conference"
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-royal-900/60 backdrop-blur-[2px]"></div>

                            <div className="relative p-8 h-full flex flex-col justify-center">
                                <h4 className="text-2xl font-bold text-white mb-6 border-b border-gold-500/30 pb-4">Key Discussion Points</h4>
                                <ul className="space-y-4">
                                    {[
                                        "AI & Digital Transformation",
                                        "Banking in the Metaverse",
                                        "Intelligent Automation",
                                        "Regtech & Data Analytics",
                                        "Cloud Migration & Cyber Security",
                                        "Digital Payments Models"
                                    ].map((item, index) => (
                                        <motion.li
                                            key={index}
                                            initial={{ opacity: 0, x: 20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.2 + (index * 0.1) }}
                                            className="flex items-center text-gray-200"
                                        >
                                            <span className="w-2 h-2 bg-gold-500 rounded-full mr-3 shadow-[0_0_10px_rgba(245,158,11,0.5)]"></span>
                                            {item}
                                        </motion.li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
