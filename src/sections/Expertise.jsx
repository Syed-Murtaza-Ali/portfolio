import Section from "../components/Section";
import SectionTitle from "../components/SectionTitle";

const technologies = [
    "Python",
    "JavaScript",
    "React",
    "Vite",
    "Tailwind CSS",
    "TensorFlow",
    "PyTorch",
    "Pandas",
    "NumPy",
    "Scikit-learn",
    "FastAPI",
    "SQL",
    "SQLite",
    "Power BI",
    "Excel",
    "Docker",
    "Git",
    "GitHub",
    "Figma",
];

function Expertise() {
    return (
        <Section id="expertise">
            <SectionTitle
                eyebrow="TECH STACK"
                title="<Tools and technologies I enjoy working with/>" description="I'm continuously expanding my toolkit while focusing on building practical AI and data-driven applications."
            />

            <div className="mt-20 flex flex-wrap gap-4">
                {technologies.map((tech) => (
                    <div
                        key={tech}
                        className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-4 text-gray-300 transition hover:border-electric-iris/30 hover:bg-white/[0.05]"
                    >
                        {tech}
                    </div>
                ))}
            </div>
        </Section>
    );
}

export default Expertise;