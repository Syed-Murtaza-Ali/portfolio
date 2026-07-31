import { HiBriefcase } from "react-icons/hi2";

import Section from "../components/Section";
import GlassCard from "../components/GlassCard";
import SectionTitle from "../components/SectionTitle";

import experience from "../data/experience";

function Experience() {
    return (
        <Section id="experience">
            <SectionTitle
                eyebrow="EXPERIENCE"
                title={
                    <>
                        {"<"}Learning through
                        <br />
                        real-world problems{"/>"}
                    </>
                }
                description="My journey combines business operations, analytics and technology-driven problem solving."
            />

            {/* Timeline */}
            <div className="relative mt-20">
                {/* Line */}
                <div className="absolute left-5 top-0 hidden h-full w-px bg-white/10 md:block" />

                <div className="space-y-12">
                    {experience.map((item) => (
                        <div key={item.id} className="relative md:pl-16">
                            {/* Dot */}
                            <div className="absolute left-0 top-8 hidden h-10 w-10 items-center justify-center rounded-full border border-electric-iris/30 bg-electric-iris/10 text-electric-iris md:flex">
                                <HiBriefcase />
                            </div>

                            <GlassCard className="p-8">
                                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                                    <div>
                                        <h3 className="text-2xl font-bold text-white">
                                            {item.role}
                                        </h3>
                                        <p className="mt-2 text-electric-iris">
                                            {item.company}
                                        </p>
                                    </div>

                                    <span className="text-sm text-gray-500">
                                        {item.period}
                                    </span>
                                </div>

                                <p className="mt-6 leading-8 text-gray-400">
                                    {item.description}
                                </p>

                                <div className="mt-6 flex flex-wrap gap-3">
                                    {item.skills.map((skill) => (
                                        <span
                                            key={skill}
                                            className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-gray-300"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </GlassCard>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    );
}

export default Experience;