import { useEffect, useRef } from "react";

// Full spectrum used by the constellation cluster itself — wider than the
// ambient background particles, to read as a distinct "signature visual".
const CLUSTER_COLORS = [
    "#8052ff", // electric iris
    "#a78bfa",
    "#ffb829", // saffron spark
    "#15846e", // deep verdant
    "#2dd4bf",
    "#d946ef",
    "#60a5fa",
    "#ffffff",
];

// Organic, slightly lobed blob radius function — a handful of summed sine
// harmonics gives an irregular "brain/cloud" silhouette instead of a
// perfect circle or ellipse.
function blobRadius(theta, seedOffsets) {
    let r = 1;
    for (const { amp, freq, phase } of seedOffsets) {
        r += amp * Math.sin(freq * theta + phase);
    }
    return r;
}

function makeBlobShape() {
    const harmonics = [
        { amp: 0.16, freq: 2, phase: Math.random() * Math.PI * 2 },
        { amp: 0.12, freq: 3, phase: Math.random() * Math.PI * 2 },
        { amp: 0.08, freq: 5, phase: Math.random() * Math.PI * 2 },
        { amp: 0.05, freq: 7, phase: Math.random() * Math.PI * 2 },
    ];
    return (theta) => blobRadius(theta, harmonics);
}

function isInsideBlob(x, y, cx, cy, rx, ry, shapeFn) {
    const dx = x - cx;
    const dy = y - cy;
    const theta = Math.atan2(dy / ry, dx / rx);
    const normalized = Math.sqrt((dx / rx) ** 2 + (dy / ry) ** 2);
    return normalized <= shapeFn(theta);
}

function makeParticle(x, y, isCore) {
    return {
        baseX: x,
        baseY: y,
        x,
        y,
        size: isCore ? 3 + Math.random() * 7 : 2 + Math.random() * 4,
        rotation: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.01,
        phase: Math.random() * Math.PI * 2,
        floatSpeed: 0.0006 + Math.random() * 0.0008,
        floatRadius: 3 + Math.random() * (isCore ? 7 : 4),
        color: CLUSTER_COLORS[Math.floor(Math.random() * CLUSTER_COLORS.length)],
        baseOpacity: isCore
            ? 0.35 + Math.random() * 0.4
            : 0.12 + Math.random() * 0.18,
        twinkleSpeed: 0.0008 + Math.random() * 0.0015,
        twinklePhase: Math.random() * Math.PI * 2,
    };
}

function drawTriangle(ctx, p, opacity) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    ctx.strokeStyle = p.color;
    ctx.globalAlpha = opacity;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(0, -p.size);
    ctx.lineTo(p.size * 0.87, p.size * 0.5);
    ctx.lineTo(-p.size * 0.87, p.size * 0.5);
    ctx.closePath();
    ctx.stroke();
    ctx.restore();
}

// className/anchor let the cluster be positioned within its parent —
// by default it's biased toward the right side of its container so it
// reads as a hero visual rather than sitting behind body text.
function Constellation({ className = "", coreCount = 260, anchor = "right" }) {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        let particles = [];
        let frameId;
        let width = 0;
        let height = 0;
        let startTime = performance.now();

        const build = () => {
            width = canvas.clientWidth;
            height = canvas.clientHeight;
            canvas.width = width * window.devicePixelRatio;
            canvas.height = height * window.devicePixelRatio;
            ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);

            const cx = anchor === "right" ? width * 0.68 : anchor === "left" ? width * 0.32 : width * 0.5;
            const cy = height * 0.48;
            const rx = Math.min(width * 0.34, height * 0.42);
            const ry = Math.min(width * 0.3, height * 0.48);
            const shapeFn = makeBlobShape();

            const core = [];
            let attempts = 0;
            while (core.length < coreCount && attempts < coreCount * 40) {
                attempts++;
                const x = cx + (Math.random() * 2 - 1) * rx * 1.1;
                const y = cy + (Math.random() * 2 - 1) * ry * 1.1;
                if (isInsideBlob(x, y, cx, cy, rx, ry, shapeFn)) {
                    core.push(makeParticle(x, y, true));
                }
            }

            // Sparse ambient particles around the cluster, within this
            // component's own canvas only — the page-wide ambient field
            // is handled separately by Background.jsx.
            const ambientCount = Math.round(coreCount * 0.35);
            const ambient = Array.from({ length: ambientCount }, () =>
                makeParticle(Math.random() * width, Math.random() * height, false)
            );

            particles = [...core, ...ambient];
        };

        const tick = (now) => {
            const t = now - startTime;
            ctx.clearRect(0, 0, width, height);
            for (const p of particles) {
                p.x = p.baseX + Math.cos(t * p.floatSpeed + p.phase) * p.floatRadius;
                p.y = p.baseY + Math.sin(t * p.floatSpeed * 1.3 + p.phase) * p.floatRadius;
                p.rotation += p.spin;
                const twinkle = 0.6 + 0.4 * Math.sin(t * p.twinkleSpeed + p.twinklePhase);
                drawTriangle(ctx, p, p.baseOpacity * twinkle);
            }
            frameId = requestAnimationFrame(tick);
        };

        build();
        frameId = requestAnimationFrame(tick);
        window.addEventListener("resize", build);

        return () => {
            cancelAnimationFrame(frameId);
            window.removeEventListener("resize", build);
        };
    }, [coreCount, anchor]);

    return (
        <canvas
            ref={canvasRef}
            className={className}
            style={{ width: "100%", height: "100%" }}
        />
    );
}

export default Constellation;