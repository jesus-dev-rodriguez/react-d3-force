import { useEffect, useMemo, useRef, type ReactNode } from "react";
import { Controller } from "./controller";
import type { ContextValue } from "./types";
import { NodeCanvasContext } from "./context";

export function NodeCanvas({ children }: { children: ReactNode }) {
    const controllerRef = useRef(new Controller())

    const value: ContextValue = useMemo(() => ({
        simulation: controllerRef.current.simulation,
        setNode: (settings) => controllerRef.current.setNode(settings),
        setLink: (settings) => controllerRef.current.setLink(settings)
    }), [])


    useEffect(() => {
        controllerRef.current.start()

        return () => {
            controllerRef.current.stop()
        }
    }
        , [])


    return <NodeCanvasContext value={value}>{children}</NodeCanvasContext>
}