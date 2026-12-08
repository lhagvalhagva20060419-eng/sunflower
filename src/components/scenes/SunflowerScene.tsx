"use client";

import { Droplet, Flower2, RotateCcw, RotateCw, Sprout } from "lucide-react";
import { useRef, useState, type PointerEvent } from "react";
import { getGrowthStage } from "@/store/missionState";
import { useMissionStore } from "@/store/useMissionStore";
import { audio } from "@/utils/audio";
import { SunflowerArtwork } from "../art/SunflowerArtwork";
import { GreenhouseEnvironment } from "../art/SculptureEnvironment";
import { Sculpture } from "../three/Sculpture";
import { ChapterHeading, NextAction } from "../ui/Actions";

const steps = [
  {
    title: "Үрээ тарих",
    message: "Бүх том зүйл жижигхэн эхлэлээс бий болдог.",
    icon: Sprout,
  },
  {
    title: "Услах",
    message: "Мөрөөдөлдөө бага багаар ойртоорой.",
    icon: Droplet,
  },
  {
    title: "Дэлбээлүүлэх",
    message: "Өөрийнхөө хурдаар өсөж хөгжөөрэй.",
    icon: Flower2,
  },
  {
    title: "Дэлбээллээ",
    message: "Ирэх он чинь гэрэл гэгээтэй байг.",
    icon: Flower2,
  },
] as const;

export default function SunflowerScene() {
  const stage = useMissionStore((state) =>
    getGrowthStage(state.progress.interactions),
  );
  const grow = useMissionStore((state) => state.growFlower);
  const [rotation, setRotation] = useState(0);
  const pointer = useRef<{ id: number; x: number }>(null);
  const current = steps[stage];
  const bloomed = stage === 3;

  function plant() {
    grow();
    if (stage === 2) audio.play("bloom");
    else audio.play("packet");
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!bloomed || !event.isPrimary || event.button !== 0) return;
    pointer.current = { id: event.pointerId, x: event.clientX };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    const active = pointer.current;
    if (!active || active.id !== event.pointerId) return;
    const delta = (event.clientX - active.x) * 0.009;
    active.x = event.clientX;
    setRotation((angle) => (angle + delta) % (Math.PI * 2));
  }

  return (
    <div className="flower-grid" data-growth={stage}>
      <div className="chapter-copy flower-copy">
        <ChapterHeading>Наранцэцгийн үр</ChapterHeading>
        <p className="growth-quote" aria-live="polite">
          {current.message}
        </p>
        <div className="action-row">
          {bloomed ? (
            <NextAction>Амрах цаг</NextAction>
          ) : (
            <button
              type="button"
              className="button button-primary"
              onClick={plant}
            >
              <current.icon size={19} aria-hidden="true" />
              {current.title}
            </button>
          )}
        </div>
        {bloomed && (
          <div className="rotation-tools">
            <span>Цэцгийг эргүүлж харах</span>
            <button
              type="button"
              className="icon-button"
              aria-label="Зүүн тийш эргүүлэх"
              onClick={() => setRotation((angle) => angle - 0.5)}
            >
              <RotateCcw size={17} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="icon-button"
              aria-label="Баруун тийш эргүүлэх"
              onClick={() => setRotation((angle) => angle + 0.5)}
            >
              <RotateCw size={17} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
      <div
        className="flower-art model-art"
        data-bloomed={bloomed}
        role="img"
        aria-label={
          bloomed ? "Дэлбээлсэн алтан наранцэцэг" : "Ургаж буй наранцэцэг"
        }
        onPointerDown={startDrag}
        onPointerMove={move}
        onLostPointerCapture={() => {
          pointer.current = null;
        }}
      >
        <GreenhouseEnvironment />
        <div className="greenhouse-dawn" aria-hidden="true" />
        <div className="flower-subject">
          <Sculpture kind="flower" value={stage} rotation={rotation}>
            <SunflowerArtwork stage={stage} rotation={rotation} />
          </Sculpture>
        </div>
      </div>
      <ol className="growth-steps" aria-label="Наранцэцгийн ургалт">
        {steps.map(({ title, icon: Icon }, index) => (
          <li
            key={title}
            data-current={index === stage}
            data-done={index < stage}
            aria-current={index === stage ? "step" : undefined}
          >
            <Icon size={20} aria-hidden="true" />
            <span>{title}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
