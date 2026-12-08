import { useEffect, useState } from "react";

/*
| The hero's one memorable moment: a small network that is always
| passing packets. Packets are SMIL motions, so they are simply not
| rendered when the visitor prefers reduced motion.
*/

const usePrefersReducedMotion = () => {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (!window.matchMedia) return undefined;

    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);

    update();
    query.addEventListener?.("change", update);

    return () => query.removeEventListener?.("change", update);
  }, []);

  return reduced;
};

const nodes = [
  { id: "core", x: 260, y: 170, r: 26, fill: "#60a5fa", label: "Core" },
  { id: "sw1", x: 130, y: 90, r: 17, fill: "#93c5fd" },
  { id: "sw2", x: 400, y: 100, r: 17, fill: "#93c5fd" },
  { id: "sw3", x: 150, y: 260, r: 17, fill: "#93c5fd" },
  { id: "sw4", x: 390, y: 265, r: 17, fill: "#93c5fd" },
  { id: "a", x: 50, y: 40, r: 9, fill: "#dbeafe" },
  { id: "b", x: 70, y: 150, r: 9, fill: "#dbeafe" },
  { id: "c", x: 470, y: 40, r: 9, fill: "#dbeafe" },
  { id: "d", x: 500, y: 150, r: 9, fill: "#dbeafe" },
  { id: "e", x: 60, y: 320, r: 9, fill: "#dbeafe" },
  { id: "f", x: 215, y: 330, r: 9, fill: "#dbeafe" },
  { id: "g", x: 340, y: 335, r: 9, fill: "#dbeafe" },
  { id: "h", x: 480, y: 320, r: 9, fill: "#dbeafe" },
];

const links = [
  ["core", "sw1"],
  ["core", "sw2"],
  ["core", "sw3"],
  ["core", "sw4"],
  ["sw1", "a"],
  ["sw1", "b"],
  ["sw2", "c"],
  ["sw2", "d"],
  ["sw3", "e"],
  ["sw3", "f"],
  ["sw4", "g"],
  ["sw4", "h"],
];

const byId = Object.fromEntries(nodes.map((node) => [node.id, node]));

const pathFor = (from, to) =>
  `M${byId[from].x} ${byId[from].y} L${byId[to].x} ${byId[to].y}`;

// Routes follow real links, so packets always travel along a wire
const packets = [
  { route: ["a", "sw1", "core"], dur: 3.6, begin: 0, color: "#ffffff" },
  { route: ["core", "sw4", "h"], dur: 3.8, begin: 1.1, color: "#bfdbfe" },
  { route: ["e", "sw3", "core", "sw2", "d"], dur: 6.4, begin: 2.3, color: "#93c5fd" },
  { route: ["c", "sw2", "core", "sw3", "f"], dur: 6.4, begin: 0.6, color: "#86efac" },
];

const routeD = ({ route }) =>
  route
    .map((id, i) => `${i === 0 ? "M" : "L"}${byId[id].x} ${byId[id].y}`)
    .join(" ");

const Topology = ({ className = "" }) => {
  const reduced = usePrefersReducedMotion();

  return (
    <svg
      viewBox="0 0 540 370"
      className={className}
      role="img"
      aria-label="A small computer network passing data between devices"
    >
      {links.map(([from, to]) => (
        <path
          key={`${from}-${to}`}
          d={pathFor(from, to)}
          stroke="rgba(180,205,255,0.32)"
          strokeWidth="2"
          fill="none"
        />
      ))}

      {nodes.map((node) => (
        <g key={node.id}>
          <circle cx={node.x} cy={node.y} r={node.r + 7} fill={node.fill} opacity="0.14" />
          <circle cx={node.x} cy={node.y} r={node.r} fill={node.fill} />
        </g>
      ))}

      {!reduced &&
        packets.map((packet) => (
          <g key={packet.route.join("-")}>
            <circle r="5.5" fill={packet.color}>
              <animateMotion
                dur={`${packet.dur}s`}
                begin={`${packet.begin}s`}
                repeatCount="indefinite"
                path={routeD(packet)}
                calcMode="linear"
              />
            </circle>
          </g>
        ))}

      <text x="260" y="214" textAnchor="middle" fontSize="12" fill="#9fb3d9" fontWeight="600">
        Core router
      </text>
    </svg>
  );
};

export default Topology;
