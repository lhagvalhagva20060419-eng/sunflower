"use client";

import { Flame, LockKeyhole, SkipForward } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { gift } from "@/data/personalization";
import { useTimedProgress } from "@/hooks/useMotionSettings";
import { useMissionStore } from "@/store/useMissionStore";
import { audio } from "@/utils/audio";
import { LanternArtwork } from "../art/LanternArtwork";
import { Atmosphere } from "../effects/Atmosphere";
import { ChapterHeading, NextAction } from "../ui/Actions";

export default function WishScene() {
  const launched = useMissionStore((state) =>
    state.progress.interactions.includes("wish-launched"),
  );
  const record = useMissionStore((state) => state.record);
  const next = useMissionStore((state) => state.next);
  const [launching, setLaunching] = useState(false);
  const wish = useRef<HTMLTextAreaElement>(null);
  const reply = useRef<HTMLParagraphElement>(null);
  const progress = useTimedProgress(2850, launching);
  const travel = launching ? progress : launched ? 1 : 0;

  function launch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (launched) return;
    if (wish.current) wish.current.value = "";
    setLaunching(true);
    record("wish-launched");
    audio.play("wish");
    requestAnimationFrame(() => reply.current?.focus({ preventScroll: true }));
  }

  return (
    <div className="wish-screen" data-launched={launched}>
      <div
        className="wish-art"
        role="img"
        aria-label={
          launched
            ? "Одод руу хөөрөх алтан дэнлүү"
            : "Ододтой цастай шөнийн тэнгэр"
        }
      >
        <LanternArtwork progress={travel} visible={launched} />
        <Atmosphere effect="snow" />
      </div>
      <div className="chapter-copy wish-copy">
        <ChapterHeading>{gift.celebrationYear} оны хүсэл</ChapterHeading>
        <p className="chapter-text">
          Ирэх онд биелүүлэхийг хүсэж байгаа зүйл байна уу?
        </p>

        <form className="wish-form" onSubmit={launch} hidden={launched}>
          <label htmlFor="private-wish">
            Чиний хүсэл <span>(заавал бөглөхгүй)</span>
          </label>
          <textarea
            ref={wish}
            id="private-wish"
            placeholder={`${gift.celebrationYear} оны хүслээ энд бичээрэй...`}
            rows={4}
            maxLength={600}
            autoComplete="off"
            spellCheck={false}
            aria-describedby="wish-privacy"
          />
          <p className="wish-privacy" id="wish-privacy">
            <LockKeyhole size={15} aria-hidden="true" /> Хүсэл чинь зөвхөн энэ
            цонхонд үлдэж, хөөргөхөд арилна.
          </p>
          {!launched && (
            <button className="button button-primary" type="submit">
              <Flame size={18} aria-hidden="true" /> Хүслээ тэнгэрт хөөргөх
            </button>
          )}
        </form>
        {launched ? (
          <>
            <p className="wish-reply" role="status" tabIndex={-1} ref={reply}>
              Ирэх онд чиний хүссэн бүхэн бага багаар биелээсэй.
            </p>
            <NextAction>Үргэлжлүүлэх</NextAction>
          </>
        ) : (
          <button type="button" className="button button-quiet" onClick={next}>
            <SkipForward size={17} aria-hidden="true" /> Алгасах
          </button>
        )}
      </div>
    </div>
  );
}
