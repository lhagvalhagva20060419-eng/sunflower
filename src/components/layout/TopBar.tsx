"use client";

import { useRef, type ReactNode } from "react";
import {
  AudioLines,
  Pause,
  Play,
  RotateCcw,
  Settings2,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { gift, type GraphicsQuality } from "@/data/personalization";
import { useMotionSettings } from "@/hooks/useMotionSettings";
import { useMissionStore } from "@/store/useMissionStore";
import { audio } from "@/utils/audio";
import { BrandMark } from "../art/BrandMark";
import { Countdown } from "../ui/Countdown";

export function SoundToggle({ withLabel = false }: { withLabel?: boolean }) {
  const music = useMissionStore((state) => state.settings.music);
  const effects = useMissionStore((state) => state.settings.effects);
  const update = useMissionStore((state) => state.updateSettings);
  const active = music || effects;
  const label = active ? "Дууг унтраах" : "Дууг асаах";

  function toggle() {
    if (!active) audio.arm();
    update({ music: !active, effects: !active });
  }

  const Icon = active ? Volume2 : VolumeX;
  return (
    <button
      type="button"
      className={withLabel ? "button button-secondary" : "icon-button"}
      onClick={toggle}
      aria-label={label}
      title={label}
      data-active={active}
    >
      <Icon size={19} aria-hidden="true" />
      {withLabel && label}
    </button>
  );
}

function SettingToggle({
  children,
  checked,
  onChange,
  disabled,
}: {
  children: ReactNode;
  checked: boolean;
  onChange: (value: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <label className="setting-row">
      <span>{children}</span>
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        onChange={(event) => onChange(event.currentTarget.checked)}
        disabled={disabled}
      />
    </label>
  );
}

export function TopBar() {
  const settings = useMissionStore((state) => state.settings);
  const update = useMissionStore((state) => state.updateSettings);
  const countdownVisible = useMissionStore((state) => state.countdownVisible);
  const setCountdownVisible = useMissionStore(
    (state) => state.setCountdownVisible,
  );
  const paused = useMissionStore((state) => state.paused);
  const togglePause = useMissionStore((state) => state.togglePause);
  const restart = useMissionStore((state) => state.restart);
  const { systemReduced } = useMotionSettings();
  const dialog = useRef<HTMLDialogElement>(null);
  const PauseIcon = paused ? Play : Pause;

  function toggleChannel(channel: "music" | "effects", enabled: boolean) {
    if (enabled) audio.arm();
    update({ [channel]: enabled });
  }

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="wordmark" role="img" aria-label={gift.project}>
          <BrandMark size={43} />
          <div>
            <strong>OPERATION</strong>
            <span>SUNFLOWER</span>
          </div>
        </div>
        <div className="topbar-controls">
          {gift.showCountdown && countdownVisible && <Countdown />}
          <div className="topbar-buttons">
            <SoundToggle />
            <button
              className="icon-button"
              type="button"
              aria-label="Тохиргоо"
              title="Тохиргоо"
              aria-haspopup="dialog"
              onClick={() => dialog.current?.showModal()}
            >
              <Settings2 size={19} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
      <dialog
        className="settings-dialog"
        ref={dialog}
        aria-labelledby="settings-title"
      >
        <div className="settings-inner">
          <div className="settings-head">
            <h2 id="settings-title">Тохиргоо</h2>
            <button
              className="icon-button"
              type="button"
              aria-label="Тохиргоог хаах"
              onClick={() => dialog.current?.close()}
            >
              <X size={21} aria-hidden="true" />
            </button>
          </div>
          <SettingToggle
            checked={settings.music}
            onChange={(value) => toggleChannel("music", value)}
          >
            Арын хөгжим
          </SettingToggle>
          <SettingToggle
            checked={settings.effects}
            onChange={(value) => toggleChannel("effects", value)}
          >
            Дууны эффект
          </SettingToggle>
          <label className="setting-row range-row">
            <span>
              <AudioLines size={16} aria-hidden="true" /> Дууны хэмжээ
            </span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={settings.volume}
              onChange={(event) =>
                update({ volume: event.currentTarget.valueAsNumber })
              }
            />
          </label>
          <SettingToggle
            checked={settings.reducedMotion || systemReduced}
            disabled={systemReduced}
            onChange={(value) => update({ reducedMotion: value })}
          >
            Хөдөлгөөн багасгах
          </SettingToggle>
          {systemReduced && (
            <p className="settings-caption">
              Төхөөрөмжийн хөдөлгөөн багасгах тохиргоо идэвхтэй.
            </p>
          )}
          {gift.showCountdown && (
            <SettingToggle
              checked={countdownVisible}
              onChange={setCountdownVisible}
            >
              Шинэ оны тоолуур
            </SettingToggle>
          )}
          <label className="setting-row">
            <span>Дүрсний чанар</span>
            <select
              value={settings.graphics}
              onChange={(event) =>
                update({
                  graphics: event.currentTarget.value as GraphicsQuality,
                })
              }
            >
              <option value="auto">Автомат</option>
              <option value="low">Хөнгөн (2D)</option>
              <option value="high">Өндөр</option>
            </select>
          </label>
          <div className="settings-actions">
            <button
              type="button"
              className="button button-secondary"
              onClick={togglePause}
            >
              <PauseIcon size={18} aria-hidden="true" />
              {paused ? "Хөдөлгөөн үргэлжлүүлэх" : "Хөдөлгөөн түр зогсоох"}
            </button>
            <button
              type="button"
              className="button button-quiet"
              onClick={() => {
                dialog.current?.close();
                restart();
              }}
            >
              <RotateCcw size={17} aria-hidden="true" />
              Дахин эхлүүлэх
            </button>
          </div>
        </div>
      </dialog>
    </header>
  );
}
