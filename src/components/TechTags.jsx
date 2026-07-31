import { useEffect, useRef } from "react";
import { animate, stagger } from "animejs";

function TechTags({ items, size = "sm", className = "" }) {
    const containerRef = useRef(null);

    const sizeClasses =
        size === "sm"
            ? "px-3 py-1 text-xs"
            : "px-3 py-2 text-sm";

    useEffect(() => {
        const root = containerRef.current;
        if (!root) return;

        const tags = root.querySelectorAll(".tech-tag");

        // Staggered pop-in reveal
        const reveal = animate(tags, {
            opacity: [0, 1],
            scale: [0.6, 1],
            translateY: [8, 0],
            duration: 500,
            delay: stagger(60),
            ease: "outBack",
        });

        // Small elastic bounce on hover — bound per tag
        const cleanups = [];
        tags.forEach((tag) => {
            const onEnter = () =>
                animate(tag, {
                    scale: 1.12,
                    translateY: -2,
                    duration: 500,
                    ease: "outElastic(1, .6)",
                });
            const onLeave = () =>
                animate(tag, {
                    scale: 1,
                    translateY: 0,
                    duration: 300,
                    ease: "outQuad",
                });

            tag.addEventListener("mouseenter", onEnter);
            tag.addEventListener("mouseleave", onLeave);
            cleanups.push(() => {
                tag.removeEventListener("mouseenter", onEnter);
                tag.removeEventListener("mouseleave", onLeave);
            });
        });

        return () => {
            reveal.pause();
            cleanups.forEach((fn) => fn());
        };
    }, [items]);

    return (
        <div ref={containerRef} className={`flex flex-wrap gap-2 ${className}`}>
            {items.map((tech) => (
                <span
                    key={tech}
                    className={`tech-tag inline-block rounded-full border border-white/10 bg-white/[0.03] opacity-0 text-gray-300 transition-colors hover:border-electric-iris/40 hover:text-electric-iris ${sizeClasses}`}
                    style={{ transformOrigin: "center", willChange: "transform" }}
                >
                    {tech}
                </span>
            ))}
        </div>
    );
}

export default TechTags;