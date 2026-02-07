import React from "react";

interface FeatureSectionProps {
    title: React.ReactNode;
    description: string;
    linkText: string;
    imageSrc: string;
    imageAlt?: string;
    imagePosition: "left" | "right";
    backgroundColor?: string;
    cardClassName?: string;
    glowColor?: string;
    onLinkClick?: () => void;
}

const FeatureSection: React.FC<FeatureSectionProps> = ({
    title,
    description,
    linkText,
    imageSrc,
    imageAlt = "Feature Image",
    imagePosition,
    backgroundColor = "bg-white",
    cardClassName = "bg-[#f3f0ff]",
    glowColor = "bg-violet-400/20",
    onLinkClick,
}) => {
    return (
        <section className={`w-full ${backgroundColor} pt-10 pb-20 md:pb-32 overflow-hidden`}>
            {/* The Outer Wrapper */}
            <div className="w-full px-4 md:px-8 lg:px-12">
                {/* The Card */}
                <div className={`${cardClassName} rounded-[40px] md:rounded-[100px] w-full min-h-[70vh] flex items-center relative`}>
                    {/* The Content Grid */}
                    <div className="max-w-[1800px] mx-auto w-full px-8 md:px-16 lg:px-24 py-20 lg:py-32">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center">

                            {/* TEXT CONTENT */}
                            <div className={`lg:col-span-5 z-10 ${imagePosition === "left" ? "order-1 lg:order-2" : ""}`}>
                                <div className="flex flex-col space-y-8 md:space-y-12">
                                    <h2 className="text-6xl md:text-8xl lg:text-[110px] xl:text-[130px] font-serif text-[#0c1a32] leading-[0.85] tracking-[-0.04em]">
                                        {title}
                                    </h2>

                                    <p className="text-xl md:text-3xl text-gray-600 font-light leading-snug max-w-xl">
                                        {description}
                                    </p>

                                    <a
                                        href="#"
                                        onClick={(e) => {
                                            if (onLinkClick) {
                                                e.preventDefault();
                                                onLinkClick();
                                            }
                                        }}
                                        className="flex items-center space-x-4 text-[#0c1a32] text-2xl font-semibold group w-fit transition-all"
                                    >
                                        <span className="border-b-2 border-[#0c1a32]/10 group-hover:border-[#d4af37] pb-1">
                                            {linkText}
                                        </span>
                                        <div className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-300">
                                            <svg width="24" height="24" viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M14.0788 1.96304L2.33407 13.7077L0.919861 12.2935L12.6645 0.548828L14.0788 1.96304Z" fill="currentColor"></path>
                                                <path d="M12.5 2H1.5V0H14.5V13H12.5V2Z" fill="currentColor"></path>
                                            </svg>
                                        </div>
                                    </a>
                                </div>
                            </div>

                            {/* IMAGE CONTENT */}
                            <div className={`lg:col-span-7 relative ${imagePosition === "left" ? "order-2 lg:order-1" : ""}`}>
                                <div className={`relative lg:scale-110 ${imagePosition === "left" ? "lg:-translate-x-12 xl:-translate-x-20" : "lg:translate-x-12 xl:translate-x-20"}`}>
                                    {/* Subtle Glow */}
                                    <div className={`absolute inset-0 ${glowColor} blur-[120px] rounded-full scale-75`} />

                                    <img
                                        src={imageSrc}
                                        alt={imageAlt}
                                        className="relative w-full h-auto drop-shadow-[0_60px_100px_rgba(0,0,0,0.18)] rounded-[2rem] border border-white/40"
                                    />
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FeatureSection;
