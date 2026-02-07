import Navigation from "../components/Navigation";
import { Footer } from "../components/Footer";
import LargeHero from "../components/sections/LargeHero";
import FeatureSection from "../components/sections/FeatureSection";
import GridFeatureSection from "../components/sections/GridFeatureSection";

const Products = () => {
    return (
        <div className="min-h-screen bg-[#fcf5f1] selection:bg-orange-100 overflow-x-hidden">
            <Navigation />

            <LargeHero
                tagline={
                    <div className="flex items-center space-x-4">
                        <img
                            src="https://cdn.prod.website-files.com/65b8cd72835ceeacd4449a53/68e79dae0542bd84674a3fa1_Deployment.svg"
                            alt="Icon"
                            className="w-10 h-10"
                        />
                        <div className="text-2xl text-[#0c1a32]">
                            <span className="font-semibold">Ariya</span> <span className="text-gray-400 font-light ml-1">Deployment</span>
                        </div>
                    </div>
                }
                title={
                    <>
                        Deploy <br />
                        <span className="italic font-light">agents</span> fast
                    </>
                }
                description="Ariya Deployment provides purpose-built infrastructure for deploying and managing long-running agent workloads."
                primaryButtonText="Try LangSmith"
                secondaryButtonText="Get a demo"
                imageSrc="https://cdn.prod.website-files.com/65b8cd72835ceeacd4449a53/68e79de4069fe94f1d197c17_LS-depl-header%206.webp"
            />

            <FeatureSection
                title={
                    <>
                        Handle production <br />
                        <span className="italic font-light">workloads</span> <br />
                        at scale
                    </>
                }
                description="Opinionated task queues enable horizontal scaling to handle enterprise-scale traffic, bursty workloads, and long-running agents without performance bottlenecks."
                linkText="Learn about the task queues"
                imageSrc="https://cdn.prod.website-files.com/65b8cd72835ceeacd4449a53/68eead90fa9603844f91bf2d_LS-depl-2.png"
                imagePosition="right"
                cardClassName="bg-[#f3f0ff]"
                glowColor="bg-violet-400/20"
            />

            <FeatureSection
                title={
                    <>
                        Scale with <br />
                        <span className="italic font-light">reliability</span> <br />
                        built-in
                    </>
                }
                description="Automatic checkpointing and horizontal scaling allow your agents to run for days, recovering instantly from failures without losing state or context."
                linkText="Explore reliability features"
                imageSrc="https://cdn.prod.website-files.com/65b8cd72835ceeacd4449a53/68e79de5c319d445c53b39f7_LS-depl-1%203.webp"
                imagePosition="left"
                cardClassName="bg-[#eff6ff]"
                glowColor="bg-blue-400/20"
            />

            <GridFeatureSection
                title="Standardize your agent development"
                description="With LangSmith Deployment, you can also connect tools, configure agents, and collaborate across teams to move from development to production."
                items={[
                    {
                        iconSrc: "https://cdn.prod.website-files.com/65b8cd72835ceeacd4449a53/68e7aaa5b0de2db06e1296c0_search-sm.svg",
                        title: "Agent Studio",
                        description: "Debug agents visually with LangSmith Studio, our agent IDE. Interact with agents in real-time to speed up development.",
                        linkText: "Try out LangSmith Studio"
                    },
                    {
                        iconSrc: "https://cdn.prod.website-files.com/65b8cd72835ceeacd4449a53/68e7aaa569f6f0cff846a129_Vector.svg",
                        title: "Agent Auth",
                        description: "Control what your agent can access with granular authentication. Manage tool permissions and data access.",
                        linkText: "Try out Agent Authorization"
                    },
                    {
                        iconSrc: "https://cdn.prod.website-files.com/65b8cd72835ceeacd4449a53/68e7aaa50da80fd788ee9b12_Vector-1.svg",
                        title: "Assistants API",
                        description: "Reuse existing agents for new use cases by modifying configurations and prompts — no need to rebuild.",
                        linkText: "Modify agents with API"
                    },
                    {
                        iconSrc: "https://cdn.prod.website-files.com/65b8cd72835ceeacd4449a53/68e7aaa554e0a991df43dfd0_Frame%20633549.svg",
                        title: "Agent Registry",
                        description: "Centrally manage all agents via the registry, allowing teammates to discover and share agents.",
                        linkText: "Watch an overview"
                    }
                ]}
            />

            {/* SPACER FOR SCROLLING FEEL */}
            <div className="h-32" />
            <Footer />
        </div>
    );
};

export default Products;