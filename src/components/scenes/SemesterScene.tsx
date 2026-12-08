"use client";

import { Check } from "lucide-react";
import { gift } from "@/data/personalization";
import { useTimedProgress } from "@/hooks/useMotionSettings";
import { TrophyArtwork } from "../art/TrophyArtwork";
import { Atmosphere } from "../effects/Atmosphere";
import { ChapterHeading, NextAction } from "../ui/Actions";

const tasks = ["Лекц", "Семинар", "Лаборатори", "Бие даалт", "Шалгалт"];

export default function SemesterScene() {
  const progress = Math.round(useTimedProgress(1450) * 100);
  return (
    <div className="semester-cinema">
      <div className="semester-wash" aria-hidden="true">
        <Atmosphere effect="gold" />
      </div>
      <ChapterHeading label="MISSION COMPLETE">
        Улирлын даалгавар дууслаа
      </ChapterHeading>
      <div className="semester-emblem">
        <TrophyArtwork />
      </div>
      <div className="semester-ledger">
        <div className="ledger-title">
          <strong>{gift.previousYear} оны намрын улирал</strong>
          <span>{progress}%</span>
        </div>
        <progress max={100} value={progress} aria-label="Намрын улирлын явц" />
        <ul>
          {tasks.map((task, i) => (
            <li key={task} data-done={progress >= (i + 1) * 20}>
              <Check size={17} aria-hidden="true" /> {task}
            </li>
          ))}
        </ul>
      </div>
      <p className="chapter-text">
        Олон лаборатори, тайлан, шалгалтын ард гарсанд чинь баяр хүргэе. Энэ
        улиралд гаргасан бүх хичээл зүтгэлээрээ бахархах эрхтэй шүү. Одоо сайхан
        амрах цаг болсон.
      </p>
      <NextAction>Дараагийн даалгавар</NextAction>
    </div>
  );
}
