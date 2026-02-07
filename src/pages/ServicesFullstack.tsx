import React from "react";
import Navigation from "../components/Navigation";
import { ChevronRight, ChevronLeft, Layout, MoveRight } from "lucide-react";
import { Footer } from "../components/Footer";

const ServicesFullstack = () => {
    const pills = [
        "Web Development", "Mobile App Development", "Collaboration Solutions",
        "Cloud", "UX/UI Design", "Integration", "Building Chatbots",
        "IT Strategy and Governance", "Generative AI consulting"
    ];

    return (
        <div className="min-h-screen bg-[#0c1a32] font-sans selection:bg-red-500/30">
            <Navigation />

            {/* --- SECTION 1: DIGITAL HERO --- */}
            <header className="relative w-full min-h-screen flex items-center overflow-hidden">
                {/* Background with Dark Navy Gradient overlay */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://contentstatic.techgig.com/photo/83600041/what-it-takes-for-technologies-to-go-from-breakthrough-to-big-time.jpg?27767"
                        alt="Digital Background"
                        className="w-full h-full object-cover opacity-60"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0c1a32] via-[#0c1a32]/90 to-transparent" />
                </div>

                {/* Main Content Area */}
                <div className="relative z-10 w-full max-w-[1800px] mx-auto px-6 md:px-12 lg:px-24">
                    <div className="max-w-4xl">
                        {/* Massive Heading */}
                        <h1 className="text-white text-8xl md:text-[140px] lg:text-[180px] font-bold leading-[0.85] tracking-tighter mb-6">
                            Digital
                        </h1>

                        {/* Red Accent Bar */}
                        <div className="w-20 h-2 bg-red-600 mb-10" />

                        {/* Sub-headline */}
                        <h4 className="text-white text-2xl md:text-4xl font-light max-w-2xl mb-12 leading-tight opacity-90">
                            Comprehensive digital solutions - from cloud to mobile apps.
                        </h4>

                        {/* Sub-solution Clickable Pills */}
                        <div className="flex flex-wrap gap-3 max-w-3xl">
                            {pills.map((pill, i) => (
                                <a
                                    key={i}
                                    href={`/solutions/digital/${pill.toLowerCase().replace(/\s+/g, '-')}`}
                                    className="px-8 py-3 rounded-full border border-[#11b3cf] bg-[#11b3cf]/10 text-[#11b3cf] text-base font-bold hover:bg-[#11b3cf] hover:text-white transition-all duration-300 transform hover:-translate-y-1 active:scale-95"
                                >
                                    {pill}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom Edge Fade */}
                <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#0c1a32] to-transparent z-10" />
            </header>

            {/* --- SECTION 2: DIGITAL EXCELLENCE (BALANCED FULL) --- */}
            <section className="bg-architectural-grid relative w-full py-24 md:py-36 overflow-hidden">
                <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12">
                    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

                        {/* LEFT: THE GRAPHICS (Focused & Sized) */}
                        <div className="w-full lg:w-1/2 relative flex justify-center">
                            <div className="relative w-full max-w-[600px] scale-110"> {/* Controlled scale */}

                                {/* Base Layout Frame */}
                                <img
                                    src="https://cdn.prod.website-files.com/60fa9ed33ad004f9b8043979/612c6264c15c01163ef0bf9b_Digital%20Back%20animated.svg"
                                    className="w-full h-auto opacity-90"
                                    alt=""
                                />

                                {/* Floating Phone - Positioned to slightly overlap the frame */}
                                <img
                                    src="https://cdn.prod.website-files.com/60fa9ed33ad004f9b8043979/612c63130ca5ae107a81e3be_Digital%20Phone%20animated.svg"
                                    className="absolute top-[5%] -left-[5%] w-[45%] z-20 animate-drift-balanced drop-shadow-xl"
                                    alt="Phone"
                                />

                                {/* Floating Video - Positioned to fill the bottom right */}
                                <img
                                    src="https://cdn.prod.website-files.com/60fa9ed33ad004f9b8043979/612c30cfaa677673a99695b9_Digital%20Video.svg"
                                    className="absolute bottom-[5%] right-[0%] w-[55%] z-10 animate-drift-balanced drop-shadow-xl"
                                    style={{ animationDelay: '1s' }}
                                    alt="Video"
                                />
                            </div>
                        </div>

                        {/* RIGHT: THE CONTENT */}
                        <div className="w-full lg:w-1/2 space-y-8 text-left">
                            <h2 className="text-6xl md:text-7xl font-bold text-[#0c1a32] leading-[1.1] tracking-tight">
                                Digital excellence
                            </h2>

                            <p className="text-xl md:text-2xl text-slate-600 leading-relaxed font-light max-w-xl">
                                We deliver innovative solutions that transform your workplace.
                                With knowledge of the best-in-class technologies and a team who are
                                energised by success, you can count on us to meet your digital goals.
                            </p>

                            <a
                                href="/about/our-people/#digital-team"
                                className="group inline-flex items-center gap-6 text-red-600 font-bold uppercase tracking-widest text-sm"
                            >
                                <span>Digital Team</span>
                                <div className="relative flex items-center">
                                    <div className="w-16 h-[2px] bg-red-600 group-hover:w-24 transition-all duration-500" />
                                    <MoveRight className="ml-2 group-hover:translate-x-2 transition-transform" size={20} />
                                </div>
                            </a>
                        </div>

                    </div>
                </div>
            </section>

            {/* --- SECTION 3: READY TO SHIP (THE "READY" CARD) --- */}
            <section className="w-full bg-white py-20 px-4 md:px-12">
                <div className="max-w-[1600px] mx-auto">
                    <div className="bg-[#ebf0f0] rounded-[60px] md:rounded-[100px] py-28 flex flex-col items-center text-center px-6">
                        <h2 className="text-5xl md:text-8xl font-bold text-[#0c1a32] leading-none tracking-tighter mb-8 max-w-4xl">
                            Ready to start shipping <br className="hidden md:block" /> reliable agents faster?
                        </h2>
                        <p className="text-xl md:text-2xl text-slate-600 font-light max-w-2xl mb-12">
                            Get started with tools from the Ariya product suite for every step of the development lifecycle.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <button className="bg-[#0c1a32] text-white px-12 py-5 rounded-full text-xl font-bold hover:scale-105 transition-transform">
                                Get a demo
                            </button>
                            <button className="border border-[#0c1a32]/20 text-[#0c1a32] px-12 py-5 rounded-full text-xl font-bold hover:bg-white/50 transition-all">
                                Try Ariya
                            </button>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </div>
    );
};

export default ServicesFullstack;