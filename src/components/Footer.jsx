import React from 'react';
import logo from '../assets/Future-Banks-Summit-KSA-2023.png';

export default function Footer() {
    return (
        <footer className="py-12 bg-royal-900 border-t border-royal-800 text-center">
            {/* Logo and Tagline */}
            <div className="flex flex-col items-center justify-center mb-8">
                <img src={logo} alt="Future Banks Summit KSA" className="h-16 w-auto object-contain mb-4 opacity-80" />
                <p className="text-gray-400 text-sm max-w-md">
                    Digital Innovations Transforming the Kingdom’s Banking Landscape
                </p>
            </div>
            <p className="text-royal-700 text-sm">&copy; 2023 Future Banks Summit KSA. All rights reserved.</p>
        </footer>
    );
}
