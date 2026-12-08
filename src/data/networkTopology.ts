export const packetName = "SUNFLOWER_PACKET";

export const networkNodes = [
  { id: "pc", title: "PC", x: 17, y: 27 },
  { id: "switch", title: "Switch", x: 50, y: 27 },
  { id: "router", title: "Router", x: 83, y: 27 },
  { id: "firewall", title: "Firewall", x: 83, y: 73 },
  { id: "server", title: "Server", x: 50, y: 73 },
  { id: "archive", title: "Archive", x: 17, y: 73 },
] as const;

export type NetworkNode = (typeof networkNodes)[number]["id"];
export const networkRoute = [
  "pc",
  "switch",
  "router",
  "firewall",
  "server",
] as const satisfies readonly NetworkNode[];

export const networkLinks: ReadonlyArray<readonly [NetworkNode, NetworkNode]> =
  [
    ["pc", "switch"],
    ["switch", "router"],
    ["router", "firewall"],
    ["firewall", "server"],
    ["switch", "archive"],
  ];

export function isValidPrefix(path: readonly NetworkNode[]) {
  return (
    path.length <= networkRoute.length &&
    path.every((node, index) => node === networkRoute[index])
  );
}

export function isCompleteRoute(path: readonly NetworkNode[]) {
  return path.length === networkRoute.length && isValidPrefix(path);
}
