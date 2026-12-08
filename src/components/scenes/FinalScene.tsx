"use client";

import { Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { greeting } from "@/data/greeting";
import { gift } from "@/data/personalization";
import { scenes, type SceneId } from "@/data/scenes";
import { useMotionSettings } from "@/hooks/useMotionSettings";
import { useMissionStore } from "@/store/useMissionStore";
import { audio } from "@/utils/audio";
import { BrandMark } from "../art/BrandMark";
import { CityArtwork } from "../art/CityArtwork";
import { EnvelopeArtwork } from "../art/EnvelopeArtwork";
import { Atmosphere } from "../effects/Atmosphere";
import { SoundToggle } from "../layout/TopBar";
import { DownloadButton } from "../ui/DownloadButton";

export default function FinalScene() {
  const [fireworksPaused, setFireworksPaused] = useState(false);
  const [envelope, setEnvelope] = useState<"sealed" | "opening" | "open">(
    "sealed",
  );
  const [favorite, setFavorite] = useState<SceneId | "">("");
  const letterTitle = useRef<HTMLHeadingElement>(null);
  const jump = useMissionStore((state) => state.jump);
  const restart = useMissionStore((state) => state.restart);
  const completed = useMissionStore((state) => state.progress.completed);
  const { reduced, paused } = useMotionSettings();
  const revealed = envelope === "open";
  const FireworkIcon = fireworksPaused ? Play : Pause;

  useEffect(() => {
    if (envelope !== "opening") return;
    const timeout = window.setTimeout(
      () => setEnvelope("open"),
      reduced || paused ? 0 : 940,
    );
    return () => window.clearTimeout(timeout);
  }, [envelope, paused, reduced]);

  const showLetter = useEffectEvent(() => {
    const title = letterTitle.current;
    title?.focus({ preventScroll: true });
    title?.scrollIntoView({
      behavior: reduced || paused ? "instant" : "smooth",
      block: "start",
    });
  });

  useEffect(() => {
    if (revealed) showLetter();
  }, [revealed]);

  function revealLetter() {
    if (envelope !== "sealed") return;
    setEnvelope(reduced || paused ? "open" : "opening");
    audio.play("envelope");
  }

  return (
    <div className="final-content">
      <div className="final-sky">
        <CityArtwork finale />
        <Atmosphere effect="fireworks" stopped={fireworksPaused} />
        <div className="final-sky-text">
          <h1 id="scene-title" tabIndex={-1}>
            ШИНЭ ОНЫ МЭНД!
          </h1>
          <strong>{gift.celebrationYear}</strong>
        </div>
        <button
          type="button"
          className="icon-button final-pause"
          onClick={() => setFireworksPaused(!fireworksPaused)}
          title={fireworksPaused ? "Салют үргэлжлүүлэх" : "Салют түр зогсоох"}
          aria-label={
            fireworksPaused ? "Салют үргэлжлүүлэх" : "Салют түр зогсоох"
          }
        >
          <FireworkIcon size={19} aria-hidden="true" />
        </button>
      </div>

      <div className="final-envelope" data-open={envelope !== "sealed"}>
        {revealed ? (
          <EnvelopeArtwork />
        ) : (
          <button
            type="button"
            className="envelope-button"
            aria-controls="personal-letter"
            aria-expanded={false}
            aria-disabled={envelope === "opening"}
            onClick={revealLetter}
          >
            <EnvelopeArtwork />
            <span>Дугтуйг нээх</span>
          </button>
        )}
      </div>

      <article
        className="greeting-letter"
        id="personal-letter"
        aria-labelledby="letter-title"
        hidden={!revealed}
      >
        <BrandMark size={66} />
        <h2 id="letter-title" tabIndex={-1} ref={letterTitle}>
          {greeting.opening}
        </h2>
        {greeting.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p className="greeting-note">{greeting.developerNote}</p>
        <p className="greeting-closing">{greeting.closing}</p>
        <p className="greeting-signature">{greeting.signature}</p>
      </article>
      <div className="final-actions">
        <div className="action-row">
          <button
            type="button"
            className="button button-primary"
            onClick={restart}
          >
            <RotateCcw size={18} aria-hidden="true" /> Аяллыг дахин эхлүүлэх
          </button>
          {revealed && <DownloadButton kind="greeting" />}
          <SoundToggle withLabel />
        </div>
        <form
          className="favorite-form"
          onSubmit={(event) => {
            event.preventDefault();
            if (favorite) jump(favorite);
          }}
        >
          <label htmlFor="favorite-scene">Дуртай хэсгээ дахин үзэх</label>
          <div className="action-row">
            <select
              id="favorite-scene"
              value={favorite}
              onChange={(event) =>
                setFavorite(event.currentTarget.value as SceneId | "")
              }
            >
              <option value="">Хэсгээ сонгох</option>
              {scenes
                .filter(({ id }) => id !== "final" && completed.includes(id))
                .map(({ id, title }) => (
                  <option value={id} key={id}>
                    {title}
                  </option>
                ))}
            </select>
            <button
              type="submit"
              className="button button-secondary"
              disabled={!favorite}
            >
              Үзэх
            </button>
          </div>
        </form>
      </div>
      <footer className="final-footer">
        <BrandMark size={45} />
        <div>
          <strong>OPERATION SUNFLOWER</strong>
          <p>Made especially for {gift.recipient.full}</p>
        </div>
        <div>
          <p>
            {gift.previousYear} → {gift.celebrationYear}
          </p>
          <p>Developed by {gift.developer}</p>
        </div>
      </footer>
    </div>
  );
}
