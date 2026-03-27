import { useEffect, useRef } from "react";
import * as d3 from "d3";
import { useRegisterNode } from "../node-canvas/hooks";

interface NodeProps {
    id: string;
    r?: number;
    color?: string;
}

export function Node({ id, r = 20, color = "#ff5722" }: NodeProps) {
    const ref = useRef<SVGCircleElement>(null);

    const { simulation } = useRegisterNode({
        id,
        r,
        tick: (node) => {
            if (ref.current) {
                ref.current.setAttribute("cx", String(node.x));
                ref.current.setAttribute("cy", String(node.y));
            }
        }
    });

    useEffect(() => {
        if (!ref.current || !simulation) return;

        const drag = d3.drag<SVGCircleElement, unknown>()
            .on("start", (event) => {
                if (!event.active) simulation.alphaTarget(0.3).restart();
                const node = simulation.nodes().find(n => n.id === id);
                if (node) {
                    node.fx = node.x;
                    node.fy = node.y;
                }
                d3.select(ref.current).style("cursor", "grabbing");
            })
            .on("drag", (event) => {
                const node = simulation.nodes().find(n => n.id === id);
                if (node) {
                    node.fx = event.x;
                    node.fy = event.y;
                }
            })
            .on("end", (event) => {
                if (!event.active) simulation.alphaTarget(0);
                const node = simulation.nodes().find(n => n.id === id);
                if (node) {
                    node.fx = null;
                    node.fy = null;
                }
                d3.select(ref.current).style("cursor", "grab");
            });

        d3.select(ref.current).call(drag);
    }, [id, simulation]);

    return (
        <circle
            ref={ref}
            r={r}
            fill={color}
            stroke="#fff"
            strokeWidth={2}
            style={{ cursor: "grab" }}
        />
    );
}
