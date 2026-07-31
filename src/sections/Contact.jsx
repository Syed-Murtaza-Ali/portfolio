// Contact.jsx
import { useState } from "react";
import Section from "../components/Section";
import SectionTitle from "../components/SectionTitle";
import Button from "../components/Button";
import GlassCard from "../components/GlassCard";
import profile from "../data/profile";

function Contact() {
    const [copied, setCopied] = useState(false);

    const handleEmailClick = async (e) => {
        e.preventDefault();
        const email = "syedmurtazaali1210@gmail.com";
        try {
            await navigator.clipboard.writeText(email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            window.location.href = `mailto:${email}`;
        }
    };

    return (
        <Section id="contact">
            <GlassCard className="p-12 text-center">
                <SectionTitle
                    eyebrow="CONTACT"
                    title="<Let's build something meaningful/>"
                    titleClassName="text-2xl md:text-3xl"
                    description="Whether it's AI, machine learning, analytics or modern web applications, I'm always interested in discussing exciting opportunities."
                    align="center"
                />

                <div className="mt-12 flex flex-wrap justify-center gap-5">
                    <Button primary onClick={handleEmailClick}>
                        {copied ? "Email Copied!" : "Email Me"}
                    </Button>

                    <Button href={'https://www.linkedin.com/in/syedmurtazaali1210'} target="_blank" rel="noopener noreferrer">
                        LinkedIn
                    </Button>

                    <Button href={'https://github.com/Syed-Murtaza-Ali'} target="_blank" rel="noopener noreferrer">
                        GitHub
                    </Button>
                </div>
            </GlassCard>
        </Section>
    );
}

export default Contact;