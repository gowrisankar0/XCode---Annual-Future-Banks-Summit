import React from 'react';
import { motion } from 'framer-motion';

export default function WhoWillMeet() {
    const attendees = [
        "CIOs, CTOs, Heads of Technology",
        "Chief Digital Officers",
        "Chief Marketing Officers",
        "Heads of Retail Banking",
        "Heads of Corporate Banking",
        "Heads of Customer Experience",
        "Heads of Cards & Payments",
        "Head of Data & Analytics",
        "Heads of Governance & Compliance",
        "Digital Transformation Leaders",
        "Fintech Founders",
        "Cybersecurity Experts"
    ];

    // Duplicate list for seamless scrolling
    const scrollAttendees = [...attendees, ...attendees];

    return (
        <section id="who-to-meet" className="py-24 bg-royal-800 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                {/* Left Side: Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                        Who Will <span className="text-gold-500">You Meet?</span>
                    </h2>
                    <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                        Network with the industry's brightest minds. From C-level executives to technical pioneers, the Future Banks Summit brings together the decision-makers shaping the financial landscape of KSA.
                    </p>
                    <div className="flex gap-4">
                        <div className="p-4 bg-royal-900 rounded-lg border border-royal-700 text-center flex-1">
                            <div className="text-3xl font-bold text-gold-500 mb-1">500+</div>
                            <div className="text-sm text-gray-400">Attendees</div>
                        </div>
                        <div className="p-4 bg-royal-900 rounded-lg border border-royal-700 text-center flex-1">
                            <div className="text-3xl font-bold text-gold-500 mb-1">50+</div>
                            <div className="text-sm text-gray-400">Speakers</div>
                        </div>
                    </div>
                </motion.div>

                {/* Right Side: Vertical Auto-Scrolling Marquee (Ticker) */}
                <div className="relative h-[500px] overflow-hidden rounded-2xl bg-gradient-to-b from-royal-900/50 to-royal-900/50 border border-royal-700 backdrop-blur-sm">
                    <div className="absolute inset-0 z-10 bg-gradient-to-b from-royal-800 via-transparent to-royal-800 pointer-events-none"></div>

                    <motion.div
                        className="flex flex-col gap-4 p-6"
                        animate={{ y: [0, -50 * attendees.length] }}
                        transition={{
                            repeat: Infinity,
                            duration: 20,
                            ease: "linear"
                        }}
                    >
                        {scrollAttendees.map((attendee, index) => (
                            <div
                                key={index}
                                className="flex items-center p-4 bg-royal-800/80 rounded-xl border border-royal-700 hover:border-gold-500/50 transition-colors shadow-lg"
                            >
                                <div className="w-10 h-10 bg-gold-500/10 rounded-full flex items-center justify-center text-gold-500 font-bold mr-4">
                                    {attendee.charAt(0)}
                                </div>
                                <span className="text-white font-medium text-lg">{attendee}</span>
                            </div>
                        ))}
                    </motion.div>
                </div>

            </div>
        </section>
    );
}
