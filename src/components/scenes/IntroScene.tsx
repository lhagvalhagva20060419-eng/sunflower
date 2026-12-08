"use client";

import { CheckCircle2, Link2, Radio, ScanLine } from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { gift } from "@/data/personalization";
import { useMotionSettings, useTimedProgress } from "@/hooks/useMotionSettings";
import { useMissionStore } from "@/store/useMissionStore";
import { audio } from "@/utils/audio";
import { isRecipientName } from "@/utils/mission";
import { CityArtwork } from "../art/CityArtwork";
import { Atmosphere } from "../effects/Atmosphere";
import { NextAction } from "../ui/Actions";

const terminalLines = [
  "Системийг эхлүүллээ.",
  "Нууц зурвас илэрлээ.",
  "Холболт тогтоогдлоо.",
  "Хүлээн авагчийг баталгаажуулахад бэлэн.",
];

const log = terminalLines.map((line) => `[ OK ]  ${line}`);
const logLength = log.reduce((sum, line) => sum + line.length + 4, 0);

function BootLog() {
  const progress = useTimedProgress(3200);
  const written = Math.floor(progress * logLength);

  return (
    <ul
      className="terminal-lines"
      aria-label="Системийн төлөв"
      data-boot-state={progress === 1 ? "ready" : "typing"}
    >
      {log.map((line, index) => {
        const offset = log
          .slice(0, index)
          .reduce((sum, previous) => sum + previous.length + 4, 0);
        const count = Math.max(0, Math.min(line.length, written - offset));
        return (
          <li key={line}>
            <span className="sr-only">{line}</span>
            <span className="terminal-log-line" aria-hidden="true">
              <span className="terminal-log-prefix">
                {line.slice(0, Math.min(count, 6))}
              </span>
              {line.slice(6, count)}
              {count > 0 && count < line.length && (
                <i className="terminal-cursor" />
              )}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function SignalCheck({ onComplete }: { onComplete: () => void }) {
  const { paused } = useMotionSettings();
  const progress = useTimedProgress(710);
  const done = paused || progress >= 1;

  useEffect(() => {
    if (done) {
      onComplete();
      return;
    }
    const timeout = window.setTimeout(onComplete, 950);
    return () => window.clearTimeout(timeout);
  }, [done, onComplete]);

  return (
    <div className="terminal-content signal-check">
      <p role="status">
        <ScanLine size={17} aria-hidden="true" /> Холболтыг баталгаажуулж байна…
      </p>
      <div className="verification-track" aria-hidden="true">
        <span style={{ inlineSize: `${progress * 100}%` }} />
      </div>
    </div>
  );
}

export function IntroScene() {
  const verified = useMissionStore((state) =>
    state.progress.interactions.includes("intro-verified"),
  );
  const record = useMissionStore((state) => state.record);
  const [invalid, setInvalid] = useState(false);
  const [checking, setChecking] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const greeting = useRef<HTMLParagraphElement>(null);

  const confirm = useCallback(() => {
    record("intro-verified");
    audio.play("connect");
    requestAnimationFrame(() =>
      greeting.current?.focus({ preventScroll: true }),
    );
  }, [record]);

  function connect(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (checking) return;
    if (!input.current || !isRecipientName(input.current.value)) {
      setInvalid(true);
      input.current?.focus();
      return;
    }
    input.current.value = "";
    setInvalid(false);
    setChecking(true);
  }

  return (
    <div
      className="intro-cinema"
      data-signal={verified ? "confirmed" : checking ? "checking" : "waiting"}
    >
      <div className="intro-horizon" aria-hidden="true">
        <CityArtwork />
        <div className="horizon-mist" />
        <Atmosphere effect="snow" />
      </div>

      <div className="intro-heading">
        <p className="eyebrow">
          <Radio size={17} aria-hidden="true" /> НУУЦ ЗУРВАС
        </p>
        <h1 className="intro-title" id="scene-title" tabIndex={-1}>
          <span>OPERATION</span>
          <span>SUNFLOWER</span>
        </h1>
        <p className="intro-slogan">{gift.slogan}</p>
      </div>

      <div className="intro-location" aria-hidden="true">
        <span /> УЛААНБААТАР · {gift.previousYear}
      </div>

      <div className="intro-terminal">
        <div className="terminal-bar">
          <Link2 size={16} aria-hidden="true" />
          <span>
            {verified
              ? "CONNECTION ESTABLISHED"
              : checking
                ? "VERIFYING CONNECTION"
                : "SYSTEM INITIALIZING..."}
          </span>
        </div>
        {verified ? (
          <div className="terminal-content intro-verified">
            <p className="verification-status" role="status">
              <CheckCircle2 size={17} aria-hidden="true" /> Холболт
              баталгаажлаа.
            </p>
            <div className="verification-track" aria-hidden="true">
              <span />
            </div>
            <p className="verified-greeting" ref={greeting} tabIndex={-1}>
              Сайн уу, {gift.recipient.full}.
            </p>
            <p>Чамд зориулсан жижигхэн гэнэтийн бэлэг байна.</p>
            <NextAction>Аяллаа эхлүүлэх</NextAction>
          </div>
        ) : checking ? (
          <SignalCheck onComplete={confirm} />
        ) : (
          <div className="terminal-content">
            <BootLog />
            <form className="intro-form" onSubmit={connect} noValidate>
              <label htmlFor="recipient-name">Хүлээн авагчийн нэр</label>
              <div className="intro-form-controls">
                <input
                  ref={input}
                  id="recipient-name"
                  placeholder="Нэрээ оруулна уу"
                  autoComplete="off"
                  autoCapitalize="words"
                  spellCheck={false}
                  maxLength={80}
                  aria-invalid={invalid}
                  aria-describedby={invalid ? "name-error" : undefined}
                  onInput={() => invalid && setInvalid(false)}
                />
                <button className="button button-primary" type="submit">
                  Холболт үүсгэх
                </button>
              </div>
              {invalid && (
                <p id="name-error" className="input-error" role="alert">
                  Нэрээ дахин шалгаад үзээрэй.
                </p>
              )}
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
