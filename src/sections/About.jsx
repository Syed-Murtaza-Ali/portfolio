import {
    HiLightBulb,
    HiCpuChip,
    HiRocketLaunch,
    HiChartBar,
} from "react-icons/hi2";

import Section from "../components/Section";
import GlassCard from "../components/GlassCard";
import SectionTitle from "../components/SectionTitle";

const cards = [
    {
        icon: <HiChartBar className="text-2xl" />,
        title: "Business Perspective",
        text: "My background in Business Data Analytics allows me to understand problems before writing code. Every solution begins with understanding the business need.",
    },
    {
        icon: <HiCpuChip className="text-2xl" />,
        title: "AI & Machine Learning",
        text: "I'm exploring intelligent systems that combine machine learning, data engineering and modern software development to create practical AI applications.",
    },
    {
        icon: <HiLightBulb className="text-2xl" />,
        title: "Problem Solving",
        text: "I enjoy breaking complex problems into smaller systems, designing scalable solutions and learning new technologies along the way.",
    },
    {
        icon: <HiRocketLaunch className="text-2xl" />,
        title: "Future Vision",
        text: "My goal is to contribute to products where artificial intelligence creates measurable value rather than being added as a buzzword.",
    },
];

function About() {
    return (
        <Section id="about">
            <SectionTitle
                eyebrow="ABOUT"
                title={
                    <>
                        {"<"}Curiosity first
                        <br />
                        Technology second{"/>"}
                    </>
                }
                description="I believe great software starts with understanding people, business challenges and data before choosing technologies. My interests currently revolve around Artificial Intelligence, Machine Learning, Agentic AI and Data Analytics."
            />

            <div className="mt-20 grid gap-8 md:grid-cols-2">
                {cards.map((card) => (
                    <GlassCard
                        key={card.title}
                        className="group p-8 transition duration-300 hover:-translate-y-2 hover:border-electric-iris/30"
                    >
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-electric-iris/10 text-electric-iris">
                            {card.icon}
                        </div>

                        <h3 className="mt-8 text-2xl font-semibold text-white">
                            {card.title}
                        </h3>

                        <p className="mt-5 leading-8 text-gray-400">
                            {card.text}
                        </p>
                    </GlassCard>
                ))}
            </div>
        </Section>
    );
}

export default About;