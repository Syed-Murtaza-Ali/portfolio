import { useEffect, useRef } from "react";
import { animate, svg } from "animejs";

import { NAME_PATH, NAME_VIEWBOX, NAME_TRANSFORM } from "../data/namePath";

function AnimatedName({ text = "Syed Murtaza Ali", className = "" }) {
    const svgRef = useRef(null);

    useEffect(() => {
        const root = svgRef.current;
        if (!root) return;

        // createDrawable turns the path into a drawable geometry: it measures
        // the path's total length and sets up the stroke-dasharray/offset
        // needed to animate it being "drawn" from 0% to 100%.
        const [outline] = svg.createDrawable(root.querySelector(".name-outline"));
        const fillPath = root.querySelector(".name-fill");

        const drawAnim = animate(outline, {
            draw: ["0 0", "0 1"],
            duration: 2200,
            ease: "inOutSine",
            onComplete: () => {
                // Once the outline finishes drawing, fade in the solid fill
                // and fade the stroke outline back out.
                animate(fillPath, {
                    opacity: [0, 1],
                    duration: 700,
                    ease: "outQuad",
                });
                animate(outline, {
                    opacity: [1, 0],
                    duration: 700,
                    ease: "outQuad",
                });
            },
        });

        return () => drawAnim.pause();
    }, []);

    return (
        <svg
            ref={svgRef}
            viewBox={NAME_VIEWBOX}
            className={className}
            role="img"
            aria-label={text}
        >
            <g transform={NAME_TRANSFORM}>
                <path className="name-fill" d={NAME_PATH} fill="currentColor" opacity="0" />
                <path
                    className="name-outline"
                    d={NAME_PATH}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                />
            </g>
        </svg>
    );
}

export default AnimatedName;