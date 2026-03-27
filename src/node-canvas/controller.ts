import type { ForceLink, Simulation } from "d3-force";
import { createSimulation } from "./force";
import type { Node, Link, NodeSettings, RemoveItem, Element, LinkSettings } from './types'

export class Controller {
    simulation: Simulation<Node, Link>
    elements: Element[] = [];
    nodes: Node[]
    links: Link[]
    private updateScheduled: boolean = false;

    constructor() {
        this.simulation = createSimulation()
        this.nodes = this.simulation.nodes()
        this.links = (this.simulation.force('link') as ForceLink<Node, Link>).links()
    }

    addElement(element: Element) {
        this.elements.push(element)
    }

    delElement(element: Element): void {
        this.elements = this.elements.filter(e => e !== element)
    }

    addNode(node: Node): void {
        this.nodes.push(node)
    }

    delNode(node: Node): void {
        const i = this.nodes.indexOf(node);
        if (i > -1) this.nodes.splice(i, 1);
    }

    updateNodes(): void {
        this.simulation.nodes(this.nodes)
        this.simulation.alpha(1).restart()
    }

    addLink(link: Link): void {
        this.links.push(link)
    }

    delLink(link: Link): void {
        const i = this.links.indexOf(link);
        if (i > -1) this.links.splice(i, 1);
    }

    updateLinks(): void {
        (this.simulation.force('link') as ForceLink<Node, Link>).links(this.links)
        this.simulation.alpha(1).restart()
    }

    scheduleUpdate(): void {
        if (!this.updateScheduled) {
            this.updateScheduled = true;
            Promise.resolve().then(() => {
                this.updateNodes();
                this.updateLinks();
                this.updateScheduled = false;
            });
        }
    }

    setNode({ id, position = { x: 0, y: 0 }, r = 0, tick }: NodeSettings): RemoveItem {
        const node: Node = { ...position, r, id }
        const element: Element = {
            tick: () => tick(node)
        }

        this.addNode(node)
        this.addElement(element)
        this.scheduleUpdate()

        return () => {
            this.delNode(node)
            this.delElement(element)
            this.scheduleUpdate()
        }

    }

    setLink({ source, target, tick }: LinkSettings): RemoveItem {
        const link: Link = { source, target }
        const element: Element = {
            tick: () => tick(link)
        }

        this.addLink(link)
        this.addElement(element)
        this.scheduleUpdate()

        return () => {
            this.delLink(link)
            this.delElement(element)
            this.scheduleUpdate()
        }

    }

    start() {
        this.simulation.on('tick', () => {
            this.elements.forEach(e => e.tick())
        })
    }

    stop() {
        this.simulation.stop()
    }

}