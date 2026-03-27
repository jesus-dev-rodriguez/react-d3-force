import { use, useEffect } from "react";
import { NodeCanvasContext } from "./context";
import type { LinkSettings, NodeSettings } from "./types";

export function useNodeCanvas() {
    const ctx = use(NodeCanvasContext)

    if (ctx == null) throw new Error('Empty Node Canvas Context')

    return ctx
}

export function useRegisterNode(settings: NodeSettings) {
    const { setNode, simulation } = useNodeCanvas()
    useEffect(() => setNode(settings), [])
    return { simulation }
}

export function useRegisterLink(settings: LinkSettings) {
    const { setLink, simulation } = useNodeCanvas()
    useEffect(() => setLink(settings), [])
    return simulation
}