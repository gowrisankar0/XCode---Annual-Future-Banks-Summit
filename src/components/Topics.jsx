import React from 'react';
import { motion } from 'framer-motion';

const topics = [
    { title: "Vision 2030", subtitle: "Kingdom as Global Financial Leader", icon: "🌍", description: "Aligning banking strategies with the Kingdom's ambitious economic diversification goals." },
    { title: "Digital Transformation", subtitle: "Foundational Platform for Agility", icon: "🚀", description: "Leveraging cloud, AI, and APIs to build agile and responsive banking infrastructure." },
    { title: "Future Payments", subtitle: "Tomorrow's Digital Payments", icon: "💳", description: "Exploring the next generation of contactless, real-time, and cross-border payment solutions." },
    { title: "CX Evolution", subtitle: "Next-Gen Seamless Experience", icon: "👥", description: "Hyper-personalization and omnichannel strategies to delight the modern digital customer." },
    { title: "Data & Analytics", subtitle: "360° Overview of Banking", icon: "📊", description: "Harnessing big data to drive decision-making, risk management, and customer insights." },
    { title: "Open Banking", subtitle: "Inclusive Banking Ecosystem", icon: "🔓", description: "Creating new value streams through secure data sharing and third-party collaborations." },
    { title: "Cloud Imperative", subtitle: "Key Enabler for Business Agility", icon: "☁️", description: "Migrating legacy systems to the cloud for scalability, security, and cost-efficiency." },
    { title: "NBFI Revolution", subtitle: "Revolutionizing Money Markets", icon: "💹", description: "The growing role of Non-Banking Financial Institutions in the financial ecosystem." },
    { title: "Invisible Banks", subtitle: "Rise of 'Digital Only' Banks", icon: "📱", description: "Neobanks and challenger banks redefining traditional banking models." },
    { title: "Metaverse Banking", subtitle: "Experiential Third World Banking", icon: "🥽", description: "Immersive financial experiences and virtual economies in the Metaverse." }
];

const TopicCard = ({ topic, index }) => {
    const isEven = index % 2 === 0;

    return (
        <div className={`flex items-center justify-between w-full mb-12 relative md:flex-row ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} flex-row`}>
            {/* Card Content */}
            <motion.div
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className={`w-[85%] ml-auto md:w-[45%] md:ml-0 relative group`}
            >
                <div className="relative p-6 md:p-8 bg-royal-800/40 backdrop-blur-md rounded-2xl border border-royal-700 hover:border-gold-500/50 transition-all duration-500 hover:bg-royal-800/60 hover:shadow-[0_0_30px_rgba(245,158,11,0.1)] z-10">
                    <div className="absolute inset-0 bg-gradient-to-br from-gold-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>

                    <div className="relative z-10">
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-12 h-12 bg-royal-900 rounded-xl border border-royal-600 flex items-center justify-center text-2xl shadow-inner group-hover:border-gold-500/50 group-hover:text-gold-500 transition-colors">
                                {topic.icon}
                            </div>
                            <span className="text-royal-600 font-mono text-4xl font-bold opacity-30 group-hover:opacity-100 group-hover:text-gold-500/20 transition-all">
                                {String(index + 1).padStart(2, '0')}
                            </span>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-gold-400 transition-colors">
                            {topic.title}
                        </h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            {topic.description}
                        </p>
                    </div>
                </div>

                {/* Connection Line (Desktop) */}
                <div className={`hidden md:block absolute top-1/2 -translate-y-1/2 h-px bg-gold-500/30 w-[12%] ${isEven ? '-right-[12%]' : '-left-[12%]'}`}>
                    <div className={`absolute top-1/2 -translate-y-1/2 w-2 h-2 bg-gold-500 rounded-full shadow-[0_0_10px_#f59e0b] ${isEven ? 'right-0 translate-x-1/2' : 'left-0 -translate-x-1/2'}`}></div>
                </div>

                {/* Connection Line (Mobile) */}
                <div className="md:hidden absolute top-1/2 -translate-y-1/2 h-px bg-gold-500/30 w-[15%] -left-[15%]">
                    <div className="absolute top-1/2 -translate-y-1/2 w-2 h-2 bg-gold-500 rounded-full shadow-[0_0_10px_#f59e0b] left-0 -translate-x-1/2"></div>
                </div>
            </motion.div>

            {/* Center Node (Desktop) */}
            <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-royal-900 border-2 border-gold-500 rounded-full z-20 shadow-[0_0_15px_#f59e0b]">
                <div className="w-1.5 h-1.5 bg-gold-500 rounded-full m-auto animate-pulse"></div>
            </div>

            {/* Mobile Node (Left Side) */}
            <div className="md:hidden absolute left-4 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-royal-900 border-2 border-gold-500 rounded-full z-20 shadow-[0_0_10px_#f59e0b]">
                <div className="w-1 h-1 bg-gold-500 rounded-full m-auto animate-pulse"></div>
            </div>

            {/* Spacer for opposite side (Desktop only) */}
            <div className="hidden md:block w-[45%]"></div>
        </div>
    );
};

export default function Topics() {
    return (
        <section id="topics" className="py-24 bg-royal-900 relative overflow-hidden">
            {/* Background Network Effect */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-royal-900 to-royal-900"></div>
                <svg className="absolute w-full h-full" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-24">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold text-white mb-6"
                    >
                        Topic <span className="text-gold-500">Highlights</span>
                    </motion.h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto"></div>
                </div>

                <div className="relative">
                    {/* Central Vertical Line */}
                    <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: "100%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                        className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold-500/50 to-transparent -translate-x-1/2"
                    ></motion.div>

                    <div className="space-y-0">
                        {topics.map((topic, index) => (
                            <TopicCard key={index} topic={topic} index={index} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
