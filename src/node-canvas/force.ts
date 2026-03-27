import { forceCenter, forceCollide, forceLink, forceSimulation } from "d3-force";
import type { Link, Node } from './types'


const forces = {
    center: forceCenter(),
    link: forceLink<Node, Link>().id(n => n.id).distance(100),
    collide: forceCollide<Node>().radius(n => n.r ?? 0)
}

export const createSimulation = () => forceSimulation<Node, Link>()
    .force('center', forces.center)
    .force('link', forces.link)
    .force('collide', forces.collide)
