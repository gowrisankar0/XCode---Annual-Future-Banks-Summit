import React, { useState, useEffect } from 'react';
import { motion, useScroll, AnimatePresence } from 'framer-motion';
import logo from '../assets/Future-Banks-Summit-KSA-2023.png';

export default function Navbar() {
    // State for scroll effect and mobile menu toggle
    const [isScrolled, setIsScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const { scrollY } = useScroll();

    // Effect: Change navbar background opacity on scroll
    useEffect(() => {
        return scrollY.onChange((latest) => {
            setIsScrolled(latest > 50);
        });
    }, [scrollY]);

    const menuItems = ['Overview', 'Topics', 'Who to Meet', 'Why Attend'];

    return (
        <motion.nav
            className={`fixed w-full z-50 transition-all duration-300 ${isScrolled || isOpen ? 'bg-royal-900/95 backdrop-blur-md border-b border-royal-800 py-2' : 'bg-transparent py-4'
                }`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <div className="flex items-center gap-2 z-50 relative">
                        <img src={logo} alt="Future Banks Summit KSA" className="h-12 w-auto object-contain" />
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            {menuItems.map((item) => (
                                <a
                                    key={item}
                                    href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                                    className="text-gray-300 hover:text-gold-400 px-3 py-2 rounded-md text-sm font-medium transition-colors relative group"
                                >
                                    {item}
                                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold-500 transition-all group-hover:w-full"></span>
                                </a>
                            ))}
                            <button className="bg-gradient-to-r from-gold-600 to-gold-400 hover:from-gold-500 hover:to-gold-300 text-royal-900 px-6 py-2 rounded-full text-sm font-bold transition-all transform hover:scale-105 shadow-lg shadow-gold-500/20">
                                Register Now
                            </button>
                        </div>
                    </div>

                    {/* Mobile Hamburger Button */}
                    <div className="md:hidden z-50 relative">
                        <motion.button
                            initial={false}
                            animate={isOpen ? "open" : "closed"}
                            onClick={() => setIsOpen(!isOpen)}
                            className="w-12 h-12 rounded-full bg-royal-800/50 backdrop-blur-md border border-royal-700 flex items-center justify-center hover:border-gold-500/50 transition-colors focus:outline-none"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <svg width="24" height="24" viewBox="0 0 24 24" className="text-gold-500">
                                <motion.path
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    variants={{
                                        closed: { d: "M 4 6 L 20 6" },
                                        open: { d: "M 6 18 L 18 6" }
                                    }}
                                    transition={{ duration: 0.3 }}
                                />
                                <motion.path
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    d="M 4 12 L 20 12"
                                    variants={{
                                        closed: { opacity: 1 },
                                        open: { opacity: 0 }
                                    }}
                                    transition={{ duration: 0.2 }}
                                />
                                <motion.path
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    variants={{
                                        closed: { d: "M 4 18 L 20 18" },
                                        open: { d: "M 6 6 L 18 18" }
                                    }}
                                    transition={{ duration: 0.3 }}
                                />
                            </svg>
                        </motion.button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "100vh" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="md:hidden fixed inset-0 top-0 bg-royal-900/98 backdrop-blur-xl z-40 flex flex-col items-center justify-center"
                    >
                        <div className="flex flex-col items-center space-y-8">
                            {menuItems.map((item, index) => (
                                <motion.a
                                    key={item}
                                    href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                                    onClick={() => setIsOpen(false)}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 + index * 0.1 }}
                                    className="text-2xl font-bold text-white hover:text-gold-500 transition-colors"
                                >
                                    {item}
                                </motion.a>
                            ))}
                            <motion.button
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                                className="bg-gradient-to-r from-gold-600 to-gold-400 text-royal-900 px-8 py-3 rounded-full text-lg font-bold shadow-lg shadow-gold-500/20"
                            >
                                Register Now
                            </motion.button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
