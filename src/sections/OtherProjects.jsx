import { HiCodeBracket, HiGlobeAlt } from "react-icons/hi2";
import Section from "../components/Section";
import SectionTitle from "../components/SectionTitle";
import GlassCard from "../components/GlassCard";
import TechTags from "../components/TechTags";
import otherProjects from "../data/other-projects";

function OtherProjects() {
    return (
        <Section id="other-projects">
            <SectionTitle
                eyebrow="MORE ON GITHUB"
                title="<Smaller builds and coursework/>"
                description="Additional projects and exercises — less depth than the featured work above, but part of how I got there."
            />

            <div className="mt-12 grid gap-4 md:grid-cols-2">
                {otherProjects.map((project) => (
                    <GlassCard
                        key={project.id}
                        className="p-6 transition hover:-translate-y-1 hover:border-sky-500/30"
                    >
                        <div className="flex items-start justify-between gap-3">
                            <h3 className="font-semibold text-white">
                                {project.title}
                            </h3>

                            <div className="flex shrink-0 gap-2">
                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-500 transition hover:text-white"
                                    aria-label={`${project.title} GitHub repository`}
                                >
                                    <HiCodeBracket className="text-xl" />
                                </a>

                                {project.demo && (
                                    <a
                                        href={project.demo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-gray-500 transition hover:text-sky-400"
                                        aria-label={`${project.title} Live Demo`}
                                    >
                                        <HiGlobeAlt className="text-xl" />
                                    </a>
                                )}
                            </div>
                        </div>

                        <p className="mt-2 text-sm text-gray-400">
                            {project.tagline}
                        </p>

                        <TechTags
                            items={project.technologies}
                            className="mt-4"
                        />
                    </GlassCard>
                ))}
            </div>
        </Section>
    );
}

export default OtherProjects;