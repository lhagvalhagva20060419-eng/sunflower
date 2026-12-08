"use client";

import { BookOpen, CarFront, Coffee, Flower2, Square } from "lucide-react";
import { useState, type PointerEvent } from "react";
import { useMotionSettings } from "@/hooks/useMotionSettings";
import { useMissionStore } from "@/store/useMissionStore";
import { audio } from "@/utils/audio";
import { CafeArtwork } from "../art/CafeArtwork";
import { ChapterHeading, NextAction } from "../ui/Actions";

const objects = {
  latte: {
    name: "Caramel latte",
    message: "Caramel latte шүү, андуураагүй байгаа биз? :)",
    icon: Coffee,
    x: 23.5,
    y: 65,
  },
  chocolate: {
    name: "Шоколад",
    message: "Ирэх он амттай дурсамжаар дүүрэн байг.",
    icon: Square,
    x: 43,
    y: 80.7,
  },
  book: {
    name: "Ном",
    message: "Шинэ он бол бичигдээгүй шинэ хуудас юм.",
    icon: BookOpen,
    x: 63,
    y: 77.3,
  },
  vase: {
    name: "Наранцэцэг",
    message: "Өвлийн дунд ч гэрэл гэгээ байж болдог.",
    icon: Flower2,
    x: 79,
    y: 46.4,
  },
  car: {
    name: "Тоглоомон машин",
    message: "Ирэх замууд чинь сонин сайхан газруудад хүргэг.",
    icon: CarFront,
    x: 40,
    y: 53.7,
  },
} as const;

type CafeObject = keyof typeof objects;
const objectIds = Object.keys(objects) as CafeObject[];

export default function CafeScene() {
  const [selected, setSelected] = useState<CafeObject>();
  const interactions = useMissionStore((state) => state.progress.interactions);
  const quality = useMissionStore((state) => state.settings.graphics);
  const record = useMissionStore((state) => state.record);
  const { reduced, paused } = useMotionSettings();
  const current = selected ? objects[selected] : null;

  function interact(id: CafeObject) {
    setSelected(id);
    if (id !== "car") record(id);
    audio.play("cafe");
  }

  function moveView(event: PointerEvent<HTMLDivElement>) {
    if (paused || reduced || quality === "low" || event.pointerType !== "mouse")
      return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--cafe-x", `${x * 11}px`);
    event.currentTarget.style.setProperty("--cafe-y", `${y * 8}px`);
  }

  return (
    <div className="cafe-screen">
      <div className="cafe-title">
        <ChapterHeading>Амрах цаг</ChapterHeading>
        <p className="chapter-text">
          Цонхны цаана цас орж байна. Ширээн дээрх зүйлсээс сонирхсоноо
          сонгоорой.
        </p>
      </div>
      <div
        className="cafe-art"
        onPointerMove={moveView}
        onPointerLeave={(event) => {
          event.currentTarget.style.removeProperty("--cafe-x");
          event.currentTarget.style.removeProperty("--cafe-y");
        }}
      >
        <CafeArtwork
          latte={interactions.includes("latte")}
          chocolate={interactions.includes("chocolate")}
          book={interactions.includes("book")}
          vase={interactions.includes("vase")}
        />
        {objectIds.map((id) => {
          const { icon: Icon, name, x, y } = objects[id];
          return (
            <button
              className="cafe-hotspot"
              type="button"
              key={id}
              style={{ left: `${x}%`, top: `${y}%` }}
              onClick={() => interact(id)}
              aria-label={name}
              aria-pressed={selected === id}
              title={name}
              data-easter={id === "car"}
            >
              <span>
                <Icon size={14} aria-hidden="true" />
              </span>
            </button>
          );
        })}
      </div>
      <div className="cafe-caption">
        <div className="cafe-message" aria-live="polite">
          {current && <p key={selected}>{current.message}</p>}
        </div>
        <NextAction>Хүслээ бодох</NextAction>
      </div>
    </div>
  );
}
