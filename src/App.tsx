import { NodeCanvas } from "./node-canvas/components";
import { Node } from "./components/Node";
import { Link } from "./components/Link";

function App() {
  return (
    <div style={{ width: "100vw", height: "100vh", backgroundColor: "#242424", margin: 0, padding: 0 }}>
      <NodeCanvas>
        <svg style={{ width: "100%", height: "100%" }} viewBox="-500 -500 1000 1000">
          <Link source="1" target="2" />
          <Link source="2" target="3" />
          <Link source="3" target="4" />
          <Link source="4" target="1" />
          <Link source="1" target="3" />

          <Node id="1" color="#f44336" />
          <Node id="2" color="#4caf50" />
          <Node id="3" color="#2196f3" />
          <Node id="4" color="#ffeb3b" />
        </svg>
      </NodeCanvas>
    </div>
  );
}

export default App;
