import { createContext } from "react";
import type { ContextValue } from "./types";

export const NodeCanvasContext = createContext<ContextValue|null>(null)
