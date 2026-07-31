import { useEffect, useState } from "react";

import profile from "../data/profile";
import Container from "./Container";
import Button from "./Button";
import { HiBars3, HiXMark } from "react-icons/hi2";

const links = [
    { name: "Projects", href: "#projects" },
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Technologies", href: "#expertise" },
    { name: "Contact", href: "#contact" },
];

function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 25);
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header className="fixed inset-x-0 top-0 z-50">
            <Container>
                <div
                    className={`mt-5 flex h-16 items-center justify-between rounded-2xl border transition-all duration-300 ${scrolled
                        ? "border-white/10 bg-slate-950/85 shadow-2xl backdrop-blur-2xl"
                        : "border-transparent bg-transparent"
                        } px-6`}
                >
                    {/* Logo */}
                    <a
                        href="#hero"
                        className="text-lg font-semibold tracking-tight text-white"
                    >
                        {"<"}Murtaza
                        <span className="text-sky-400">/</span>
                        {">"}
                    </a>

                    {/* Desktop Navigation */}

                    <nav className="hidden items-center gap-8 lg:flex">
                        {links.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-sm text-gray-400 transition hover:text-white"
                            >
                                {link.name}
                            </a>
                        ))}
                    </nav>

                    {/* Desktop Buttons */}

                    <div className="hidden items-center gap-3 lg:flex">
                        <Button href="#contact">
                            Let's Talk
                        </Button>

                        <Button primary href={profile.links.resume} target="_blank" rel="noopener noreferrer" download>
                            Resume
                        </Button>
                    </div>

                    {/* Mobile */}

                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="lg:hidden text-white"
                    >
                        {mobileOpen ? <HiXMark size={28} /> : <HiBars3 size={28} />}
                    </button>
                </div>

                {mobileOpen && (
                    <div className="mt-3 rounded-2xl border border-white/10 bg-slate-950/90 backdrop-blur-xl p-6 lg:hidden">
                        <nav className="flex flex-col gap-6">
                            {links.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="text-gray-300"
                                >
                                    {link.name}
                                </a>
                            ))}

                            <Button primary href={profile.links.resume} target="_blank" rel="noopener noreferrer" download>
                                Resume
                            </Button>
                        </nav>
                    </div>
                )}
            </Container>
        </header>
    );
}

export default Navbar;