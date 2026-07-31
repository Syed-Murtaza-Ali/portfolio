import { useEffect, useRef } from "react";
import { createTimeline, animate, stagger, svg } from "animejs";

// status: "complete" | "active" | "pending"
const NODE_FILL = {
    complete: "#15846e",
    active: "#8052ff",
    pending: "#262626",
};

const NODE_STROKE = {
    complete: "#4fc9ab",
    active: "#b9a6ff",
    pending: "#525252",
};

const BADGE_CLASS = {
    complete: "text-emerald-400",
    active: "text-electric-iris",
    pending: "text-gray-500",
};

function JourneyTimeline({ items }) {
    const rootRef = useRef(null);

    const nodeX = 30;
    const rowGap = 104;
    const viewHeight = items.length * rowGap;

    const linePath = items
        .map((_, i) => {
            const y = rowGap / 2 + i * rowGap;
            return `${i === 0 ? "M" : "L"}${nodeX},${y}`;
        })
        .join(" ");

    useEffect(() => {
        const root = rootRef.current;
        if (!root) return;

        const [line] = svg.createDrawable(root.querySelector(".journey-line"));
        const checks = svg.createDrawable(root.querySelectorAll(".journey-check"));
        const nodes = root.querySelectorAll(".journey-node");
        const rows = root.querySelectorAll(".journey-row");
        const activeRings = root.querySelectorAll(".journey-ring-active");
        const pendingRings = root.querySelectorAll(".journey-ring-pending");
        const activeBadges = root.querySelectorAll(".journey-badge-active");

        // Ambient loops — independent of the intro, run for as long as the card is mounted
        if (activeRings.length) {
            animate(activeRings, {
                scale: [1, 1.9],
                opacity: [0.55, 0],
                duration: 1700,
                loop: true,
                ease: "outSine",
            });
        }
        if (pendingRings.length) {
            animate(pendingRings, {
                strokeDashoffset: [0, -24],
                duration: 6000,
                loop: true,
                ease: "linear",
            });
        }

        // Intro sequence: the connecting line draws in, each stop lights up
        // as the line "reaches" it, and completed stops draw their checkmark.
        const tl = createTimeline({
            defaults: { ease: "outQuart" },
            // Event: fires once when the whole intro finishes playing
            onComplete: () => {
                if (activeBadges.length) {
                    animate(activeBadges, {
                        backgroundColor: [
                            "rgba(128,82,255,0)",
                            "rgba(128,82,255,0.25)",
                            "rgba(128,82,255,0)",
                        ],
                        duration: 900,
                        ease: "inOutSine",
                    });
                }
            },
        });

        tl.add(line, { draw: ["0 0", "0 1"], duration: 1500, ease: "inOutSine" })
            .add(
                nodes,
                { scale: [0, 1], opacity: [0, 1], duration: 450, ease: "outBack", delay: stagger(340) },
                150
            )
            .add(
                rows,
                { opacity: [0, 1], translateX: [-10, 0], duration: 450, delay: stagger(340) },
                150
            )
            .add(
                checks,
                { draw: ["0 0", "0 1"], duration: 400, ease: "outQuad", delay: stagger(340) },
                500
            );

        return () => tl.pause();
    }, [items]);

    return (
        <div ref={rootRef} className="mt-10 flex gap-5">
            <svg
                viewBox={`0 0 60 ${viewHeight}`}
                width={60}
                height={viewHeight}
                className="shrink-0 overflow-visible"
            >
                <path
                    className="journey-line"
                    d={linePath}
                    fill="none"
                    stroke="#3f3f3f"
                    strokeWidth="2"
                />

                {items.map((item, i) => {
                    const cy = rowGap / 2 + i * rowGap;
                    return (
                        <g key={item.title}>
                            {item.status === "active" && (
                                <circle
                                    className="journey-ring-active"
                                    cx={nodeX}
                                    cy={cy}
                                    r="9"
                                    fill="none"
                                    stroke={NODE_STROKE.active}
                                    strokeWidth="2"
                                    style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }}
                                />
                            )}

                            {item.status === "pending" && (
                                <circle
                                    className="journey-ring-pending"
                                    cx={nodeX}
                                    cy={cy}
                                    r="9"
                                    fill="none"
                                    stroke="#525252"
                                    strokeWidth="1.5"
                                    strokeDasharray="3 3"
                                />
                            )}

                            <circle
                                className="journey-node"
                                cx={nodeX}
                                cy={cy}
                                r="7"
                                fill={NODE_FILL[item.status]}
                                stroke={NODE_STROKE[item.status]}
                                strokeWidth="1.5"
                                style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }}
                            />

                            {item.status === "complete" && (
                                <path
                                    className="journey-check"
                                    d={`M${nodeX - 3},${cy} l2.2,2.4 l4.2,-5`}
                                    fill="none"
                                    stroke="#0a0a0a"
                                    strokeWidth="1.6"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            )}
                        </g>
                    );
                })}
            </svg>

            <div className="flex-1">
                {items.map((item) => (
                    <div
                        key={item.title}
                        className="journey-row flex items-center justify-between opacity-0"
                        style={{ height: `${rowGap}px` }}
                    >
                        <span className="text-gray-200">{item.title}</span>
                        <span
                            className={`journey-badge-${item.status} whitespace-nowrap rounded-full px-3 py-1 text-sm ${BADGE_CLASS[item.status]}`}
                        >
                            {item.statusLabel}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default JourneyTimeline;