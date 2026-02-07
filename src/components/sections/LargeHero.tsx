import React from "react";

interface LargeHeroProps {
    tagline: React.ReactNode;
    title: React.ReactNode;
    description: string;
    primaryButtonText: string;
    secondaryButtonText: string;
    imageSrc: string;
    onPrimaryClick?: () => void;
    onSecondaryClick?: () => void;
}

const LargeHero: React.FC<LargeHeroProps> = ({
    tagline,
    title,
    description,
    primaryButtonText,
    secondaryButtonText,
    imageSrc,
    onPrimaryClick,
    onSecondaryClick,
}) => {
    return (
        <header className="relative min-h-[90vh] flex items-center overflow-hidden bg-[#fcf5f1] mt-20">
            {/* Background Decorative Waves */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <img
                    src="https://cdn.prod.website-files.com/65b8cd72835ceeacd4449a53/65ba6019572459e74360e58c_Background-cta-shapes.svg"
                    className="absolute top-0 right-[-5%] w-[60%] opacity-[0.08] rotate-6"
                    alt=""
                />
            </div>

            <div className="w-full max-w-[1800px] mx-auto px-6 md:px-12 lg:px-20 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-4 items-center">
                    {/* LEFT CONTENT */}
                    <div className="lg:col-span-5 flex flex-col space-y-8 md:space-y-12">
                        {tagline && <div className="flex items-center space-x-4">{tagline}</div>}

                        <h1 className="text-6xl md:text-8xl xl:text-[120px] font-serif text-[#0c1a32] leading-[0.85] tracking-[-0.04em]">
                            {title}
                        </h1>

                        <p className="text-xl md:text-2xl text-gray-600 max-w-md leading-relaxed font-light">
                            {description}
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <button
                                onClick={onPrimaryClick}
                                className="bg-[#0c1a32] text-white px-10 py-5 rounded-full text-xl font-medium hover:bg-black transition-all shadow-xl"
                            >
                                {primaryButtonText}
                            </button>
                            <button
                                onClick={onSecondaryClick}
                                className="bg-white border-2 border-gray-200 text-[#0c1a32] px-10 py-5 rounded-full text-xl font-medium hover:bg-gray-50 transition-all"
                            >
                                {secondaryButtonText}
                            </button>
                        </div>
                    </div>

                    {/* RIGHT IMAGE */}
                    <div className="lg:col-span-7 relative">
                        <div className="relative lg:-mr-20 xl:-mr-32 transition-all duration-700 hover:scale-[1.01]">
                            {/* Brand Gold Glow */}
                            <div className="absolute inset-0 bg-[#d4af37] opacity-30 blur-[160px] rounded-full scale-125 translate-x-10" />

                            {/* The Dashboard UI */}
                            <div className="relative rounded-[30px] md:rounded-[50px] overflow-hidden shadow-[0_60px_120px_-30px_rgba(0,0,0,0.4)] border-[10px] md:border-[18px] border-[#0c1a32] bg-[#0c1a32]">
                                <img
                                    src={imageSrc}
                                    alt="Product Interface"
                                    className="w-full h-auto object-cover scale-[1.02]"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default LargeHero;
