import {type Simulation, type SimulationLinkDatum, type SimulationNodeDatum} from 'd3-force'


export interface Node extends SimulationNodeDatum {
  id:string|number
  r?:number
}

export interface Link extends SimulationLinkDatum<Node>{}

export interface Element {
  tick:()=>void
}

export interface Position {
  x:number,
  y:number
}

export type RemoveItem = ()=>void
export type NodeTick = (node:Node)=>void
export type LinkTick = (link:Link)=>void

export interface ContextValue {
  setNode: (settings:NodeSettings)=>RemoveItem
  setLink: (settings:LinkSettings)=>RemoveItem
  simulation: Simulation<Node,Link>
}

export interface NodeSettings {
  id:string|number
  r?:number
  position?:Position
  tick:NodeTick
}

export interface LinkSettings {
  source:string|number
  target:string|number
  tick:LinkTick
}

