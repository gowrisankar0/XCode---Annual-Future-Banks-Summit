import React from 'react';

export default function Features() {
    const features = [
        { title: "Lightning Fast", desc: "Optimized for speed with zero-config builds and instant HMR." },
        { title: "Secure by Default", desc: "Enterprise-grade security features built directly into the core." },
        { title: "Fully Customizable", desc: "Extend and modify every aspect of the framework to fit your needs." }
    ];

    return (
        <section id="features" className="py-20 bg-slate-800/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold mb-4">Why Choose Us?</h2>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        We provide the tools you need to build modern web applications with ease and precision.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="p-8 rounded-2xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition-colors group">
                            <div className="w-12 h-12 bg-indigo-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-indigo-500/20 transition-colors">
                                <div className="w-6 h-6 bg-indigo-500 rounded-sm"></div>
                            </div>
                            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                            <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
