import React, { useMemo } from "react";
// @ts-ignore
import CytoscapeComponent from "react-cytoscapejs";
import { Graph } from "./Graph"; // tu clase con vértices y aristas

const GraphView: React.FC = () => {
  const graph = new Graph();

  // Convertimos vertices a nodos Cytoscape
  const nodes = useMemo(() => {
    return graph.getVertex().map((v) => ({
      data: { id: v.label, label: v.label },
    }));
  }, [graph]);

  // Convertimos edges a aristas Cytoscape
  const edges = useMemo(() => {
    return graph.getEdges().map((e) => ({
      data: {
        source: e.source.label,
        target: e.destination.label,
        label: `${e.weight}`,
      },
    }));
  }, [graph]);

  const elements = [...nodes, ...edges];

  return (
    <div
      style={{
        width: "1000px",
        height: "600px",
        marginLeft: "50px",
        marginTop: "50px",
        border: "1px solid #ccc",
        overflow: "visible", // para evitar que el grafo se corte al hacer zoom
      }}
    >
      <CytoscapeComponent
        elements={elements}
        style={{ width: "100%", height: "100%" }}
        layout={{ name: "cose", fit: true }} // layout automático con fuerzas, sin centrar
        stylesheet={[
          {
            selector: "node",
            style: {
              label: "data(label)",
              "background-color": "#4a90e2",
              color: "#fff",
              "text-valign": "center",
              "text-halign": "center",
              "font-size": "14px",
              width: 50,
              height: 50,
            },
          },
          {
            selector: "edge",
            style: {
              label: "data(label)",
              width: 3,
              "line-color": "#333",
              "target-arrow-shape": "triangle",
              "target-arrow-color": "#333",
              "curve-style": "bezier", // arista curva
              "font-size": "12px",
              color: "red", // color del peso
            },
          },
        ]}
        minZoom={0.1}  // evita que desaparezca al alejar
        maxZoom={2}    // evita zoom exagerado
        wheelSensitivity={0.2} // control del scroll
      />
    </div>
  );
};

export default GraphView;
