import { useRef } from "react";
import { useRegisterLink } from "../node-canvas/hooks";

interface LinkProps {
    source: string;
    target: string;
}

export function Link({ source, target }: LinkProps) {
    const ref = useRef<SVGLineElement>(null);

    useRegisterLink({
        source,
        target,
        tick: (link) => {
            if (ref.current) {
                const s = link.source as any;
                const t = link.target as any;
                ref.current.setAttribute("x1", String(s.x || 0));
                ref.current.setAttribute("y1", String(s.y || 0));
                ref.current.setAttribute("x2", String(t.x || 0));
                ref.current.setAttribute("y2", String(t.y || 0));
            }
        }
    });

    return (
        <line
            ref={ref}
            stroke="#999"
            strokeOpacity={0.6}
            strokeWidth={5}
        />
    );
}
