import React from "react";
import Navigation from "../components/Navigation";
import { Footer } from "../components/Footer";

const Customers = () => {
    const stories = [
        {
            title: "How Morningstar saves 30% of analysts' time with Mo, its AI Research Assistant",
            logo: "https://cdn.prod.website-files.com/65c81e88c254bb0f97633a71/683ed8583aab2220a0584112_logo_morningstar.svg",
            thumbnail: "https://cdn.prod.website-files.com/65c81e88c254bb0f97633a71/683ebed2db7596a00aeb6883_Frame%20441.webp",
            url: "https://blog.langchain.dev/morningstar-intelligence-engine-puts-personalized-investment-insights-at-analysts-fingertips/"
        },
        {
            title: "How Outshift by Cisco boosted productivity 10x with their AI Platform Engineer",
            logo: "https://cdn.prod.website-files.com/65c81e88c254bb0f97633a71/683ed87403a63aa548ec4478_outshift-logo-text-white%201.svg",
            thumbnail: "https://cdn.prod.website-files.com/65c81e88c254bb0f97633a71/683ed5b3c305e1f0810ee165_Zrzut%20ekranu%202025-05-29%20o%2008.39.51%201.webp",
            url: "https://blog.langchain.dev/cisco-outshift/"
        },
        {
            title: "How Rakuten speeds up time-to-market for business operations",
            logo: "https://cdn.prod.website-files.com/65c81e88c254bb0f97633a71/683ed87d3aab2220a0585c54_logo_Rakuten.svg",
            thumbnail: "https://cdn.prod.website-files.com/65c81e88c254bb0f97633a71/683ed6ec5f21e86c8f67b24e_Zrzut%20ekranu%202025-05-29%20o%2008.40.28%201.webp",
            url: "https://blog.langchain.dev/customers-rakuten/"
        }
    ];

    return (
        <div className="relative min-h-screen selection:bg-red-500/30">

            <Navigation />

            <main>
                {/* 2. HERO: Full-screen height with centered text */}
                <header className="relative w-full h-screen flex items-center bg-[#0c1a32] overflow-hidden">

                    {/* Background Layer */}
                    <div className="absolute inset-0 z-0">
                        {/* Dark gradient to ensure the white Nav Pill stands out */}
                        <div className="absolute inset-0 bg-gradient-to-b from-[#0c1a32] via-transparent to-[#0c1a32] z-10" />

                        <video
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="w-full h-full object-cover"
                        >
                            <source src="https://customer-xp1a3vy0ydc4ega7.cloudflarestream.com/bb6cf069546e3d829aa5808ac8b07748/downloads/default.mp4" type="video/mp4" />
                        </video>
                    </div>

                    {/* Content Layer: The Heading */}
                    <div className="w-full px-6 md:px-12 lg:px-20 z-20">
                        <div className="max-w-[1800px] mx-auto">
                            <div className="max-w-[1100px]">
                                <h1 className="text-[60px] md:text-[90px] lg:text-[120px] font-serif text-white leading-[0.95] tracking-tighter mb-8">
                                    We help developers get <br />
                                    <span className="italic font-light">their agents</span> to production
                                </h1>
                                <div className="max-w-[700px]">
                                    <p className="text-xl md:text-3xl text-white/80 font-light leading-relaxed">
                                        Ariya provides the agent engineering platform and open source frameworks developers need to ship reliable agents fast.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                </header>

                {/* 3. FEATURED STORIES */}
                <section className="py-32 bg-[#f8faff] w-full">
                    <div className="px-[5%] w-full">
                        <div className="mb-20">
                            <div className="text-sm font-bold uppercase tracking-[0.4em] text-slate-400 mb-6">
                                FEATURED STORIES
                            </div>
                            <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold text-[#0c1a32] tracking-tighter leading-[1] max-w-4xl">
                                Hear from engineers who trust Ariya products.
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                            {stories.map((story, index) => (
                                <div key={index} className="group">
                                    <div className="relative mb-8 rounded-[40px] overflow-hidden aspect-[16/10] bg-white shadow-sm">
                                        <img src={story.thumbnail} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="" />

                                        <div className="absolute bottom-6 left-6 w-12 h-12 bg-white rounded-full flex items-center justify-center group-hover:bg-[#a78bfa] transition-colors">
                                            <svg className="w-5 h-5 ml-1" viewBox="0 0 32 32"><path d="M7 7.53705C7 6.39614 8.2232 5.6729 9.22288 6.22272L24.6103 14.6858C25.6465 15.2557 25.6465 16.7446 24.6103 17.3145L9.22288 25.7776C8.2232 26.3274 7 25.6041 7 24.4632V7.53705Z" fill="currentColor" /></svg>
                                        </div>

                                        <div className="absolute bottom-6 right-6 bg-white px-4 py-2 rounded-xl">
                                            <img src={story.logo} className="h-5 w-auto" alt="" />
                                        </div>
                                    </div>
                                    <h5 className="text-2xl font-bold text-[#0c1a32] mb-4 group-hover:text-[#a78bfa] transition-colors">{story.title}</h5>
                                    <a href={story.url} className="font-bold flex items-center gap-2">Read story →</a>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default Customers;