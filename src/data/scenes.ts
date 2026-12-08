import { gift } from "./personalization";

export const sceneDefinitions = {
  intro: { title: "Нууц зурвас", tone: "cold" },
  semester: { title: "Улирлын даалгавар дууслаа", tone: "cold" },
  network: { title: "Нууц пакет", tone: "cold" },
  career: { title: "Ирээдүйн Cybersecurity инженер", tone: "cold" },
  level: { title: `Level Up ${gift.celebrationYear}`, tone: "transition" },
  sunflower: { title: "Наранцэцгийн үр", tone: "greenhouse" },
  cafe: { title: "Амрах цаг", tone: "warm" },
  wish: { title: `${gift.celebrationYear} оны хүсэл`, tone: "night" },
  gift: { title: "Нууц бэлэг", tone: "transition" },
  final: { title: "Шинэ оны мэнд", tone: "night" },
} as const;

export type SceneId = keyof typeof sceneDefinitions;

const sceneOrder: readonly SceneId[] = [
  "intro",
  "semester",
  "network",
  "career",
  "level",
  "sunflower",
  "cafe",
  "wish",
  "gift",
  "final",
];

export const scenes = sceneOrder
  .filter(
    (id) =>
      !Object.hasOwn(gift.optionalScenes, id) ||
      gift.optionalScenes[id as keyof typeof gift.optionalScenes],
  )
  .map((id) => ({ id, ...sceneDefinitions[id] }));

export function sceneIndex(id: SceneId) {
  return scenes.findIndex((scene) => scene.id === id);
}
