import { useEffect, useRef } from "react";
import { animate, stagger } from "animejs";

// Simplified stand-in for the MASTER architecture's intra-stock /
// inter-stock attention graph: stock nodes connected by attention edges.
const NODES = [
    { id: "n1", x: 70, y: 55, label: "AAPL" },
    { id: "n2", x: 195, y: 32, label: "MSFT" },
    { id: "n3", x: 310, y: 70, label: "NVDA" },
    { id: "n4", x: 140, y: 150, label: "TSLA" },
    { id: "n5", x: 265, y: 170, label: "AMZN" },
    { id: "n6", x: 55, y: 210, label: "META" },
];

const EDGES = [
    ["n1", "n2"],
    ["n2", "n3"],
    ["n1", "n4"],
    ["n4", "n5"],
    ["n2", "n5"],
    ["n3", "n5"],
    ["n4", "n6"],
    ["n1", "n6"],
    ["n2", "n6"],
];

function NetworkGraphPreview() {
    const svgRef = useRef(null);

    useEffect(() => {
        const root = svgRef.current;
        if (!root) return;

        const edges = root.querySelectorAll(".graph-edge");
        const nodes = root.querySelectorAll(".graph-node");
        const pulses = root.querySelectorAll(".graph-pulse");

        const edgeAnim = animate(edges, {
            strokeDashoffset: [24, 0],
            opacity: [0.15, 0.65],
            duration: 2200,
            delay: stagger(150),
            loop: true,
            alternate: true,
            ease: "inOutSine",
        });

        const nodeAnim = animate(nodes, {
            scale: [1, 1.3],
            duration: 1500,
            delay: stagger(130, { from: "center" }),
            loop: true,
            alternate: true,
            ease: "inOutQuad",
        });

        const pulseAnim = animate(pulses, {
            scale: [1, 2.6],
            opacity: [0.45, 0],
            duration: 2000,
            delay: stagger(320),
            loop: true,
            ease: "outSine",
        });

        return () => {
            edgeAnim.pause();
            nodeAnim.pause();
            pulseAnim.pause();
        };
    }, []);

    return (
        <div className="relative flex h-full min-h-[360px] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900">
            <svg
                ref={svgRef}
                viewBox="0 0 380 260"
                className="h-48 w-full max-w-xs"
            >
                {EDGES.map(([a, b], i) => {
                    const from = NODES.find((n) => n.id === a);
                    const to = NODES.find((n) => n.id === b);
                    return (
                        <line
                            key={i}
                            className="graph-edge"
                            x1={from.x}
                            y1={from.y}
                            x2={to.x}
                            y2={to.y}
                            stroke="#38bdf8"
                            strokeWidth="1.5"
                            strokeDasharray="6 6"
                            strokeDashoffset="24"
                            opacity="0.2"
                        />
                    );
                })}

                {NODES.map((n) => (
                    <g key={n.id}>
                        <circle
                            className="graph-pulse"
                            cx={n.x}
                            cy={n.y}
                            r="9"
                            fill="#38bdf8"
                            opacity="0.4"
                            style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }}
                        />
                        <circle
                            className="graph-node"
                            cx={n.x}
                            cy={n.y}
                            r="6"
                            fill="#0ea5e9"
                            stroke="#e0f2fe"
                            strokeWidth="1"
                            style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }}
                        />
                        <text
                            x={n.x}
                            y={n.y - 16}
                            textAnchor="middle"
                            fontSize="10"
                            fill="#94a3b8"
                            className="select-none"
                        >
                            {n.label}
                        </text>
                    </g>
                ))}
            </svg>

            <div className="absolute bottom-6 text-center">
                <p className="text-sm uppercase tracking-[0.3em] text-gray-500">
                    Inter-Stock Attention
                </p>
            </div>
        </div>
    );
}

export default NetworkGraphPreview;