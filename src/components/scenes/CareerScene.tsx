"use client";

import { useState } from "react";
import { careerPaths } from "@/data/careerPaths";
import { gift } from "@/data/personalization";
import { ShieldArtwork } from "../art/ShieldArtwork";
import { ChapterHeading, NextAction } from "../ui/Actions";

const groups = [0, 1, 2, 3];

export default function CareerScene() {
  const [selected, setSelected] = useState<(typeof careerPaths)[number]>(
    careerPaths[0],
  );
  return (
    <div className="career-cinema">
      <div className="career-opening">
        <ChapterHeading>Ирээдүйн Cybersecurity инженер</ChapterHeading>
        <p className="career-breadcrumb">
          {gift.recipient.university} <span aria-hidden="true">→</span>{" "}
          {gift.recipient.major} <span aria-hidden="true">→</span>{" "}
          {gift.recipient.interest}
        </p>
      </div>
      <div className="career-map" data-hologram={selected.id}>
        <p className="eyebrow career-map-label">Ур чадварын зураглал</p>
        <div
          className="skill-tree"
          role="group"
          aria-label="Судалж болох чиглэлүүд"
        >
          {groups.map((group) => (
            <div
              className="skill-row"
              key={group}
              data-plane={group}
              data-branches={
                careerPaths.filter((path) => path.group === group).length
              }
            >
              {careerPaths
                .filter((path) => path.group === group)
                .map((path) => (
                  <button
                    className="skill-node"
                    key={path.id}
                    type="button"
                    aria-pressed={path.id === selected.id}
                    onClick={() => setSelected(path)}
                    onFocus={() => setSelected(path)}
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse") setSelected(path);
                    }}
                  >
                    <path.icon size={21} aria-hidden="true" />
                    <span>{path.title}</span>
                  </button>
                ))}
            </div>
          ))}
        </div>
        <div className="career-projection">
          <ShieldArtwork signal={selected.id} tier={selected.group} />
          <div className="skill-detail" aria-live="polite">
            <strong>
              <selected.icon size={15} aria-hidden="true" />
              {selected.title}
            </strong>
            <p>{selected.text}</p>
          </div>
        </div>
      </div>
      <div className="career-closing">
        <div>
          <p className="chapter-text">
            Ирээдүйд Cybersecurity-ийн ямар ч чиглэлээр мэргэшсэн, өөрийнхөө
            хүссэн мэргэжилдээ эзэн болж чадна гэдэгт чинь итгэж байгаа шүү.
          </p>
          <p className="chapter-text">
            Чиний өнөөдрийн сурч байгаа бүхэн ирээдүйн том амжилтын чинь эхлэл
            байгаасай.
          </p>
        </div>
        <NextAction>Ирээдүй рүү</NextAction>
      </div>
    </div>
  );
}
