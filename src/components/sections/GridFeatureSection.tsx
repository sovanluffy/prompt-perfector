import React from "react";

interface GridItem {
    iconSrc: string;
    title: string;
    description: string;
    linkText: string;
    href?: string;
}

interface GridFeatureSectionProps {
    title: React.ReactNode;
    description: string;
    items: GridItem[];
    backgroundColor?: string;
}

const GridFeatureSection: React.FC<GridFeatureSectionProps> = ({
    title,
    description,
    items,
    backgroundColor = "bg-[#f3f0ff]",
}) => {
    return (
        <section className={`w-full ${backgroundColor} py-24 md:py-32 overflow-hidden`}>
            <div className="w-full px-6 md:px-12 lg:px-24">
                <div className="max-w-[1800px] mx-auto">
                    {/* Header Area */}
                    <div className="flex flex-col items-center text-center mb-20 md:mb-32">
                        <h3 className="text-5xl md:text-7xl lg:text-[100px] font-serif text-[#0c1a32] leading-[0.9] tracking-tighter mb-8 max-w-4xl">
                            {title}
                        </h3>
                        <p className="text-xl md:text-2xl text-gray-600 font-light max-w-3xl leading-relaxed opacity-80">
                            {description}
                        </p>
                    </div>

                    {/* Grid Area */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {items.map((item, index) => (
                            <div
                                key={index}
                                className="group bg-white/40 border border-[#0c1a32]/10 rounded-[40px] p-10 flex flex-col justify-between min-h-[500px] transition-all duration-500 hover:bg-white hover:shadow-2xl hover:-translate-y-4"
                            >
                                <div className="space-y-8">
                                    <img
                                        src={item.iconSrc}
                                        alt={`${item.title} Icon`}
                                        className="w-16 h-16"
                                    />
                                    <h4 className="text-3xl font-serif text-[#0c1a32]">{item.title}</h4>
                                    <p className="text-lg text-gray-600 font-light leading-relaxed">
                                        {item.description}
                                    </p>
                                </div>
                                <a
                                    href={item.href || "#"}
                                    className="flex items-center space-x-2 text-[#0c1a32] font-semibold group/link border-b border-transparent hover:border-[#d4af37] w-fit pb-1 transition-all"
                                >
                                    <span>{item.linkText}</span>
                                    <svg
                                        width="15"
                                        height="14"
                                        viewBox="0 0 15 14"
                                        fill="none"
                                        className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform"
                                    >
                                        <path d="M14.0788 1.96304L2.33407 13.7077L0.919861 12.2935L12.6645 0.548828L14.0788 1.96304Z" fill="currentColor"></path>
                                        <path d="M12.5 2H1.5V0H14.5V13H12.5V2Z" fill="currentColor"></path>
                                    </svg>
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default GridFeatureSection;
