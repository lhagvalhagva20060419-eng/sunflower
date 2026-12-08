"use client";

import { Gift, SkipForward } from "lucide-react";
import { useRef, useState } from "react";
import { gift } from "@/data/personalization";
import { useMissionStore } from "@/store/useMissionStore";
import { audio } from "@/utils/audio";
import { BrandMark } from "../art/BrandMark";
import { GiftArtwork } from "../art/GiftArtwork";
import { GiftEnvironment } from "../art/SculptureEnvironment";
import { Sculpture } from "../three/Sculpture";
import { ChapterHeading, NextAction } from "../ui/Actions";
import { DownloadButton } from "../ui/DownloadButton";

function Voucher() {
  return (
    <article className="voucher" aria-label="Кофены ваучер">
      <div className="voucher-main">
        <p className="voucher-brand">OPERATION SUNFLOWER</p>
        <h2>{gift.voucher.title}</h2>
        <p className="voucher-item">{gift.voucher.item}</p>
        <dl className="voucher-meta">
          <div>
            <dt>Хүлээн авагч:</dt>
            <dd>{gift.recipient.full}</dd>
          </div>
          <div>
            <dt>Хүчинтэй хугацаа:</dt>
            <dd>{gift.celebrationYear} он</dd>
          </div>
          <div>
            <dt>Үнэ:</dt>
            <dd>{gift.voucher.price}</dd>
          </div>
          <div>
            <dt>Код:</dt>
            <dd>{gift.voucher.code}</dd>
          </div>
        </dl>
      </div>
      <div className="voucher-stub" aria-hidden="true">
        <BrandMark size={53} />
        <span>{gift.celebrationYear}</span>
      </div>
    </article>
  );
}

export default function GiftScene() {
  const open = useMissionStore((state) =>
    state.progress.interactions.includes("gift-opened"),
  );
  const record = useMissionStore((state) => state.record);
  const next = useMissionStore((state) => state.next);
  const [saved, setSaved] = useState(false);
  const reveal = useRef<HTMLDivElement>(null);

  function openGift() {
    if (open) return;
    record("gift-opened");
    audio.play("gift");
    requestAnimationFrame(() => reveal.current?.focus({ preventScroll: true }));
  }

  return (
    <div className="gift-grid" data-open={open}>
      <div className="gift-heading">
        <ChapterHeading>Нууц бэлэг</ChapterHeading>
        {!open && (
          <p className="chapter-text">
            Аяллын төгсгөлд чамд зориулсан жижигхэн бэлэг үлдлээ.
          </p>
        )}
      </div>
      <div className="gift-art model-art" data-open={open}>
        <GiftEnvironment />
        <div className="gift-subject">
          <div className="gift-ambient" aria-hidden="true" />
          <div className="gift-rays" aria-hidden="true" />
          <Sculpture kind="gift" value={open ? 1 : 0}>
            <GiftArtwork open={open} />
          </Sculpture>
        </div>
        <span className="sr-only" aria-live="polite">
          {open ? "Алтан наранцэцэг гарч ирлээ." : ""}
        </span>
        {!open && (
          <button className="gift-hit" type="button" onClick={openGift}>
            <span className="button button-primary">
              <Gift size={18} aria-hidden="true" /> Бэлгийг нээх
            </span>
          </button>
        )}
      </div>
      <div className="gift-copy">
        {!open && (
          <button type="button" className="button button-quiet" onClick={next}>
            <SkipForward size={17} aria-hidden="true" /> Алгасах
          </button>
        )}
        {open && gift.voucher.enabled && (
          <div className="gift-reveal" ref={reveal} tabIndex={-1}>
            <Voucher />
            <p className="gift-invitation">{gift.voucher.message}</p>
            <div className="action-row">
              <DownloadButton kind="voucher" onSaved={() => setSaved(true)} />
              <NextAction>
                {saved ? "Үргэлжлүүлэх" : "Хадгалахгүйгээр үргэлжлүүлэх"}
              </NextAction>
            </div>
          </div>
        )}
        {open && !gift.voucher.enabled && <NextAction>Үргэлжлүүлэх</NextAction>}
      </div>
    </div>
  );
}
