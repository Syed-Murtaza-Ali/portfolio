import { useState } from "react";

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

    return (
        <header className="fixed inset-x-0 top-0 z-50 bg-black">
            <Container>
                <div className="flex h-20 items-center justify-between">
                    {/* Logo */}
                    <a href="#hero"
                        className="text-lg font-semibold tracking-tight text-white"
                    >
                        {"<"}Murtaza
                        <span className="text-[#8052ff]">/</span>
                        {">"}
                    </a>

                    {/* Desktop Navigation */}

                    <nav className="hidden items-center gap-8 lg:flex">
                        {links.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-sm font-semibold uppercase tracking-[0.025em] text-[#9a9a9a] transition hover:text-white"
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
                        aria-label="Toggle menu"
                        aria-expanded={mobileOpen}
                    >
                        {mobileOpen ? <HiXMark size={28} /> : <HiBars3 size={28} />}
                    </button>
                </div>

                {
                    mobileOpen && (
                        <div className="mt-3 bg-black p-6 lg:hidden">
                            <nav className="flex flex-col gap-6">
                                {links.map((link) => (
                                    <a
                                        key={link.name}
                                        href={link.href}
                                        onClick={() => setMobileOpen(false)}
                                        className="text-sm font-semibold uppercase tracking-[0.025em] text-[#9a9a9a] transition hover:text-white"
                                    >
                                        {link.name}
                                    </a>
                                ))}

                                <Button primary href={profile.links.resume} target="_blank" rel="noopener noreferrer" download>
                                    Resume
                                </Button>
                            </nav>
                        </div >
                    )
                }
            </Container >
        </header >
    );
}

export default Navbar;