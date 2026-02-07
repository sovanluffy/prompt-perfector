import Navigation from "../components/Navigation";
import { Footer } from "../components/Footer";

const About = () => {
    return (
        <main className="w-full bg-white font-sans text-[#0c1a32] overflow-x-hidden">
            <Navigation />

            {/* --- SECTION: HEADER (Full Bleed Video) --- */}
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

            {/* --- SECTION: MISSION (Centered Content) --- */}
            <section className="w-full py-32 md:py-48 px-6 border-b border-gray-100">
                <div className="max-w-[1200px] mx-auto text-center">
                    <h2 className="text-4xl md:text-6xl font-serif mb-12 tracking-tight">Mission</h2>
                    <p className="text-xl md:text-3xl text-gray-600 font-light leading-[1.6]">
                        We’re on a mission to make agents as reliable as databases and APIs. To get there, we’re building the leading platform for agent engineering. Our stack helps AI teams create LLM systems that you can depend on in production. Millions of developers trust Ariya products to engineer reliable agents.
                    </p>
                </div>
            </section>

            {/* --- SECTION: MIGHTY TEAM (Wide Grid) --- */}
            <section className="w-full py-24 md:py-40 px-4 md:px-10 lg:px-16">
                <div className="max-w-[1800px] mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        <div className="lg:col-span-5 lg:pr-10">
                            <h2 className="text-5xl md:text-7xl lg:text-[85px] font-serif leading-[0.9] tracking-tighter">
                                Our small and mighty team is growing fast
                            </h2>
                        </div>
                        <div className="lg:col-span-7">
                            <img
                                src="https://cdn.prod.website-files.com/65b8cd72835ceeacd4449a53/68dcec9fe1fead6fc782eceb_2af460633e82454982017b4ff09bb360_Team%20photo.webp"
                                alt="Team photo"
                                className="w-full h-auto rounded-[30px] md:rounded-[60px] shadow-2xl"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* --- SECTION: COME JOIN US (Decorative Typography) --- */}
            <section className="w-full py-32 md:py-52 px-6 bg-[#fcf9f7]">
                <div className="max-w-[1800px] mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
                        <h2 className="text-[80px] md:text-[150px] lg:text-[200px] font-serif tracking-tighter leading-[0.75]">
                            Come join us
                        </h2>
                        <div className="max-w-lg lg:pb-10">
                            <p className="text-xl md:text-3xl text-gray-600 font-light leading-snug">
                                We’re hiring across many teams. Explore our open positions or read more about Ariya on our
                                <a href="#" className="inline-block ml-3 underline decoration-1 underline-offset-8 hover:text-[#d4af37]">Careers</a> page.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- READY TO START: FULL-SCREEN BRANDED SECTION --- */}
            <section className="w-full bg-[#f9f9ff] py-10 md:py-20">
                {/* Inner wrapper that stretches to the browser edges */}
                <div className="w-full px-4 md:px-8 lg:px-12">

                    {/* The Card: Full-width with massive radius to match LangChain style */}
                    <div className="bg-[#ebf0f0] rounded-[40px] md:rounded-[80px] lg:rounded-[120px] w-full min-h-[60vh] flex items-center justify-center relative overflow-hidden">

                        {/* Content Container: Centered but wide */}
                        <div className="max-w-[1400px] mx-auto w-full px-8 py-24 md:py-32 flex flex-col items-center text-center">

                            {/* Massive Headline with tight tracking */}
                            <h2 className="text-5xl md:text-7xl lg:text-[90px] xl:text-[110px] font-serif text-[#0c1a32] leading-[0.95] tracking-[-0.04em] mb-10">
                                Ready to start shipping <br className="hidden lg:block" />
                                <span className="italic font-light">reliable</span> agents faster?
                            </h2>

                            {/* Wide Body Text */}
                            <p className="text-xl md:text-3xl text-gray-600 font-light leading-snug max-w-3xl mb-16">
                                Get started with tools from the Ariya product suite for every step of the agent development lifecycle.
                            </p>

                            {/* Buttons: Using your main Brand Color */}
                            <div className="flex flex-col sm:flex-row items-center gap-6">
                                {/* Main Branded Button */}
                                <button className="bg-[#0c1a32] text-white px-12 py-6 rounded-full text-2xl font-semibold hover:bg-black transition-all shadow-xl hover:-translate-y-1">
                                    Get a demo
                                </button>

                                {/* Secondary Outlined Button */}
                                <button className="border-2 border-[#0c1a32]/20 bg-transparent text-[#0c1a32] px-12 py-6 rounded-full text-2xl font-semibold hover:bg-white/40 transition-all">
                                    Try LangSmith
                                </button>
                            </div>

                        </div>

                        {/* Subtle background glow to add depth to the gray card */}
                        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/30 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2" />
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
};

export default About;