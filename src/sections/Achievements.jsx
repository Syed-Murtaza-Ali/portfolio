import Section from "../components/Section";
import SectionTitle from "../components/SectionTitle";
import GlassCard from "../components/GlassCard";

const highlights = [
    {
        title: "Business Data Analytics",
        subtitle: "COMSATS University Islamabad",
        description:
            "Currently pursuing my undergraduate degree with a focus on analytics, machine learning and business intelligence.",
    },
    {
        title: "AI & Machine Learning Projects",
        subtitle: "Personal Portfolio",
        description:
            "Building practical AI, machine learning and data analytics projects to solve real-world business problems.",
    },
    {
        title: "Industry Experience",
        subtitle: "Internships & Professional Roles",
        description:
            "Gained experience across data analytics, customer operations and content delivery while strengthening communication and analytical skills.",
    },
    {
        title: "Continuous Learning",
        subtitle: "Self Driven",
        description:
            "Actively exploring Agentic AI, Large Language Models, modern web technologies and scalable software engineering.",
    },
];

function Achievements() {
    return (
        <Section id="highlights">
            <SectionTitle
                eyebrow="HIGHLIGHTS"
                title="<Always learning Always building/>"
                description="A snapshot of my academic journey, professional experience and continuous pursuit of modern AI technologies."
            />

            <div className="mt-20 grid gap-6 md:grid-cols-2">
                {highlights.map((item) => (
                    <GlassCard
                        key={item.title}
                        className="p-8 hover:-translate-y-1 hover:border-electric-iris/30"
                    >
                        <p className="text-sm uppercase tracking-[0.25em] text-electric-iris">
                            {item.subtitle}
                        </p>

                        <h3 className="mt-4 text-2xl font-semibold text-white">
                            {item.title}
                        </h3>

                        <p className="mt-5 leading-8 text-gray-400">
                            {item.description}
                        </p>
                    </GlassCard>
                ))}
            </div>
        </Section>
    );
}

export default Achievements;