import { motion } from "framer-motion";
import { HiArrowDown, HiSparkles } from "react-icons/hi2";

import AnimatedName from "../components/AnimatedName";
import profile from "../data/profile";
import JourneyTimeline from "../components/JourneyTimeline";
import Button from "../components/Button";
import Container from "../components/Container";
import GlassCard from "../components/GlassCard";

function Hero() {
    return (
        <section
            id="hero"
            className="relative flex min-h-screen items-center pt-28"
        >
            <Container>
                <div className="grid items-center gap-16 lg:grid-cols-[1.2fr_0.8fr]">
                    {/* LEFT */}
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-400">
                            <HiSparkles />
                            Available for opportunities
                        </div>

                        <h1 className="mt-8 leading-tight text-white">
                            <AnimatedName className="h-12 w-auto text-white md:h-20" />
                        </h1>

                        <h2 className="mt-8 max-w-3xl text-3xl font-semibold leading-tight text-gray-200 md:text-5xl">
                            {profile.headline}
                        </h2>

                        <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-400">
                            {profile.description}
                        </p>

                        <div className="mt-12 flex flex-wrap gap-4">
                            <Button primary href="#projects">
                                View Projects
                            </Button>

                            <Button href={profile.links.resume} target="_blank" rel="noopener noreferrer" download>
                                Download Resume
                            </Button>
                        </div>

                        <div className="mt-16 flex flex-wrap gap-12">
                            {profile.stats.map((stat) => (
                                <div key={stat.label}>
                                    <p className="text-3xl font-bold text-white">
                                        {stat.value}
                                    </p>
                                    <p className="mt-2 text-gray-500">
                                        {stat.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* RIGHT */}
                    <motion.div
                        initial={{ opacity: 0, x: 25 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                    >
                        <GlassCard className="p-8">
                            <p className="text-sm uppercase tracking-[0.3em] text-sky-400">
                                Currently Building
                            </p>

                            <h3 className="mt-5 text-3xl font-bold text-white">
                                From Data Analytics to Agentic AI
                            </h3>

                            <p className="mt-5 leading-8 text-gray-400">
                                Built a solid analytics foundation — SQL, EDA, customer
                                segmentation, ML from scratch — and now pushing into
                                Transformers and Graph Neural Networks for financial
                                forecasting, with agentic AI systems as the next frontier.
                            </p>

                            <JourneyTimeline
                                items={[
                                    {
                                        title: "Data Analytics & EDA",
                                        status: "complete",
                                        statusLabel: "Complete",
                                    },
                                    {
                                        title: "Transformer Models (MASTER)",
                                        status: "active",
                                        statusLabel: "In Progress",
                                    },
                                    {
                                        title: "Graph Neural Networks",
                                        status: "pending",
                                        statusLabel: "Learning",
                                    },
                                    {
                                        title: "Agentic AI Systems",
                                        status: "pending",
                                        statusLabel: "Exploring",
                                    },
                                ]}
                            />
                        </GlassCard>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="mt-20 flex justify-center"
                >
                    <a
                        href="#projects"
                        className="animate-bounce rounded-full border border-white/10 p-3 text-gray-400 transition hover:text-white"
                    >
                        <HiArrowDown size={20} />
                    </a>
                </motion.div>
            </Container>
        </section>
    );
}

export default Hero;