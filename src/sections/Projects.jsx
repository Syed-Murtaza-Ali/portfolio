import {
    HiArrowUpRight,
    HiCodeBracket,
    HiGlobeAlt,
} from "react-icons/hi2";

import TechTags from "../components/TechTags";
import Section from "../components/Section";
import GlassCard from "../components/GlassCard";
import Button from "../components/Button";
import NetworkGraphPreview from "../components/NetworkGraphPreview";

import projects from "../data/projects";

function Projects() {
    const featured = projects[0];
    const others = projects.slice(1);

    return (
        <Section id="projects">
            {/* Heading */}
            <div className="max-w-3xl">
                <p className="text-sm font-medium uppercase tracking-[0.35em] text-electric-iris">
                    FEATURED WORK
                </p>

                <h2 className="mt-6 text-5xl font-bold leading-tight text-white">
                    {"<"}Building products with
                    <br />
                    AI at the core{"/>"}
                </h2>

                <p className="mt-6 text-lg leading-8 text-gray-400">
                    Every project is built to solve a practical problem,
                    combining artificial intelligence, data analytics and
                    modern software engineering.
                </p>
            </div>

            {/* Featured Project */}
            <GlassCard className="mt-20 overflow-hidden">
                <div className="grid lg:grid-cols-2">
                    {/* Preview */}
                    <div className="min-h-[360px] border-b border-white/10 lg:border-b-0 lg:border-r">
                        <NetworkGraphPreview />
                    </div>

                    {/* Content */}
                    <div className="p-7">
                        <div className="flex items-center gap-3">
                            <span className="rounded-full bg-electric-iris/10 px-3 py-1 text-xs text-electric-iris">
                                {featured.category}
                            </span>
                            <span className="text-sm text-gray-500">
                                {featured.year}
                            </span>
                            {featured.status && (
                                <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-gray-400">
                                    {featured.status}
                                </span>
                            )}
                        </div>

                        <h3 className="mt-5 text-2xl font-bold leading-snug">
                            {featured.title}
                        </h3>

                        <p className="mt-3 leading-7 text-gray-300">
                            {featured.tagline}
                        </p>

                        <div className="mt-6 space-y-4">
                            <div>
                                <h4 className="text-sm font-semibold text-white">Problem</h4>
                                <p className="mt-1.5 text-sm leading-6 text-gray-400">
                                    {featured.problem}
                                </p>
                            </div>

                            <div>
                                <h4 className="text-sm font-semibold text-white">Solution</h4>
                                <p className="mt-1.5 text-sm leading-6 text-gray-400">
                                    {featured.solution}
                                </p>
                            </div>

                            <div>
                                <h4 className="text-sm font-semibold text-white">Impact</h4>
                                <p className="mt-1.5 text-sm leading-6 text-gray-400">
                                    {featured.impact}
                                </p>
                            </div>
                        </div>

                        {/* Tech */}
                        <TechTags items={featured.technologies} className="mt-6" />

                        {/* Buttons */}
                        <div className="mt-6 flex flex-wrap items-center gap-3">
                            {featured.github && (
                                <Button href={featured.github}>
                                    <HiCodeBracket />
                                    <span className="ml-2">GitHub</span>
                                </Button>
                            )}

                            {featured.demo && (
                                <Button primary href={featured.demo}>
                                    <HiGlobeAlt />
                                    <span className="ml-2">Live Demo</span>
                                </Button>
                            )}

                            {!featured.github && !featured.demo && (
                                <span className="text-sm text-gray-500">
                                    Code coming soon
                                </span>
                            )}

                            {featured.paperLink ? (
                                <a
                                    href={featured.paperLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="ml-auto flex items-center gap-2 text-gray-400 transition hover:text-white"
                                >
                                    Read the Paper
                                    <HiArrowUpRight />
                                </a>
                            ) : featured.github ? (
                                <a
                                    href={featured.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="ml-auto flex items-center gap-2 text-gray-400 transition hover:text-white"
                                >
                                    Read the full writeup
                                    <HiArrowUpRight />
                                </a>
                            ) : null}
                        </div>
                    </div>
                </div>
            </GlassCard >

            {/* Other Projects */}
            < div className="mt-12 grid gap-8 lg:grid-cols-2" >
                {
                    others.map((project) => (
                        <GlassCard
                            key={project.id}
                            className="flex h-full flex-col p-8 transition-all duration-300 hover:-translate-y-2"
                        >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-electric-iris">
                                    {project.category}
                                </span>

                                <div className="flex items-center gap-2">
                                    {project.status && (
                                        <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-400">
                                            {project.status}
                                        </span>
                                    )}

                                    <span className="text-sm text-gray-500">
                                        {project.year}
                                    </span>
                                </div>
                            </div>

                            <h3 className="mt-6 text-2xl font-bold">
                                {project.title}
                            </h3>

                            <p className="mt-4 leading-8 text-gray-400">
                                {project.tagline}
                            </p>

                            <TechTags items={project.technologies} size="md" className="mt-8" />

                            <div className="mt-auto flex items-center justify-between pt-8">
                                <div className="flex gap-3">
                                    {project.github && (
                                        <Button href={project.github}>GitHub</Button>
                                    )}
                                    {project.demo && (
                                        <Button primary href={project.demo}>Demo</Button>
                                    )}
                                </div>

                                {!project.github && !project.demo && (
                                    <span className="text-sm text-gray-500">
                                        In progress
                                    </span>
                                )}
                            </div>
                        </GlassCard>
                    ))
                }
            </div >
        </Section >
    );
}

export default Projects;