"use client";

import {
  CircleHelp,
  Database,
  GitFork,
  Monitor,
  Network,
  Router,
  RotateCcw,
  Shield,
  SkipForward,
} from "lucide-react";
import { useId, useRef, useState } from "react";
import {
  isCompleteRoute,
  isValidPrefix,
  networkLinks,
  networkNodes,
  networkRoute,
  packetName,
  type NetworkNode,
} from "@/data/networkTopology";
import { packetGreeting } from "@/data/packetGreeting";
import { useMissionStore } from "@/store/useMissionStore";
import { audio } from "@/utils/audio";
import { ChapterHeading, NextAction } from "../ui/Actions";

const icons = {
  pc: Monitor,
  switch: Network,
  router: Router,
  firewall: Shield,
  server: Database,
  archive: GitFork,
};
const nodes = Object.fromEntries(
  networkNodes.map((node) => [node.id, node]),
) as Record<NetworkNode, (typeof networkNodes)[number]>;

const stations = [17, 50, 83];
const floorLines = Array.from({ length: 19 }, (_, index) => index * 8 - 22);

export default function NetworkScene() {
  const previouslySolved = useMissionStore((state) =>
    state.progress.interactions.includes("network-solved"),
  );
  const record = useMissionStore((state) => state.record);
  const next = useMissionStore((state) => state.next);
  const [path, setPath] = useState<NetworkNode[]>(() =>
    previouslySolved ? [...networkRoute] : [],
  );
  const [notice, setNotice] = useState("");
  const [incorrect, setIncorrect] = useState<NetworkNode>();
  const [hint, setHint] = useState(false);
  const reward = useRef<HTMLDivElement>(null);
  const artId = useId();
  const current = path.at(-1);
  const previousNode = path.at(-2);
  const packet = nodes[current ?? "pc"];
  const solved = isCompleteRoute(path);
  const nextNode = networkRoute[path.length];

  function choose(node: NetworkNode) {
    if (solved || current === node) return;
    const candidate = [...path, node];
    if (!isValidPrefix(candidate)) {
      setIncorrect(node);
      setNotice(
        "Энэ зангилаа дараагийн зөв холболт биш байна. Дахиад үзээрэй.",
      );
      return;
    }

    setPath(candidate);
    setHint(false);
    setIncorrect(undefined);
    setNotice("");
    if (isCompleteRoute(candidate)) {
      record("network-solved");
      audio.play("reward");
      requestAnimationFrame(() =>
        reward.current?.focus({ preventScroll: true }),
      );
    } else {
      audio.play("packet");
    }
  }

  function reset() {
    setPath([]);
    setNotice("");
    setHint(false);
    setIncorrect(undefined);
  }

  return (
    <div className="network-grid network-cinema" data-delivered={solved}>
      <div className="chapter-copy network-intro">
        <ChapterHeading label={packetName}>Нууц пакет</ChapterHeading>
        <p className="chapter-text">
          PC-ээс эхлээд холбогдсон зангилаануудыг дарааллаар нь сонгож, пакетыг
          Server-т хүргээрэй.
        </p>
      </div>
      <div className="network-art">
        <svg
          className="network-terrain"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={artId} x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#77b5d6" stopOpacity="0" />
              <stop offset=".37" stopColor="#77b5d6" stopOpacity=".34" />
              <stop offset="1" stopColor="#77b5d6" stopOpacity=".1" />
            </linearGradient>
          </defs>
          <g fill="none" stroke={`url(#${artId})`} strokeWidth=".16">
            {floorLines.map((offset) => (
              <path key={offset} d={`M${35 + offset * 0.3} 6L${offset} 100`} />
            ))}
            {[14, 19, 25, 33, 43, 56, 73, 95].map((offset) => (
              <path key={offset} d={`M0 ${offset}H100`} />
            ))}
            {stations.map((x) => (
              <path
                key={x}
                d={`M${x - 8} 95l-4-15 4-14h16l4 14-4 15z M${x - 6} 54l-3-13 3-13h12l3 13-3 13z`}
              />
            ))}
          </g>
        </svg>
        <svg
          className="network-links"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {networkLinks.map(([from, to]) => (
            <line
              key={from + to}
              x1={nodes[from].x}
              y1={nodes[from].y}
              x2={nodes[to].x}
              y2={nodes[to].y}
              className="network-route-line"
              data-active={path.includes(from) && path.includes(to)}
              vectorEffect="non-scaling-stroke"
            />
          ))}
          {previousNode && current && (
            <line
              key={`${previousNode}-${current}`}
              className="network-route-pulse"
              x1={nodes[previousNode].x}
              y1={nodes[previousNode].y}
              x2={nodes[current].x}
              y2={nodes[current].y}
              pathLength={1}
              vectorEffect="non-scaling-stroke"
            />
          )}
        </svg>
        <div
          className="packet-position"
          style={{ left: `${packet.x}%`, top: `${packet.y}%` }}
          aria-hidden="true"
        >
          <i />
        </div>
        {networkNodes.map(({ id, x, y, title }) => {
          const Icon = icons[id];
          return (
            <button
              className="network-node"
              key={id}
              type="button"
              style={{ left: `${x}%`, top: `${y}%` }}
              data-wrong={incorrect === id}
              data-hint={hint && id === nextNode}
              data-current={current === id}
              aria-pressed={path.includes(id)}
              onClick={() => choose(id)}
              disabled={solved}
            >
              <span className="network-node-outline">
                <Icon size={27} aria-hidden="true" />
              </span>
              <span>{title}</span>
            </button>
          );
        })}
      </div>
      <div className="chapter-copy network-controls">
        <div className="network-readout">
          <div
            className="packet-progress"
            role="group"
            aria-label={`${path.length} / ${networkRoute.length} зангилаа сонголоо`}
          >
            {networkRoute.map((step, i) => (
              <span key={step} data-filled={i < path.length} />
            ))}
            <span className="packet-progress-count">
              {path.length} / {networkRoute.length}
            </span>
          </div>
          {solved ? (
            <div
              className="network-reward"
              role="status"
              tabIndex={-1}
              ref={reward}
            >
              <svg
                className="reward-seed"
                viewBox="0 0 50 50"
                width="50"
                height="50"
                aria-hidden="true"
                fill="none"
              >
                <circle
                  cx="25"
                  cy="25"
                  r="21"
                  stroke="#d7b46a"
                  strokeDasharray="1 4"
                />
                <path
                  d="M15 35c-3-10 6-21 22-25-1 15-7 27-17 28-2 0-4-1-5-3Z"
                  fill="#cf8a33"
                  stroke="#ffedaa"
                  strokeWidth="1.4"
                />
                <path
                  d="M17 36c2-8 7-14 17-22m-14 21c6-3 10-8 14-16"
                  stroke="#ffda83"
                  strokeWidth="1.25"
                />
              </svg>
              <div>
                <ul>
                  <li>
                    <span>[ SUCCESS ]</span> Пакет амжилттай дамжуулагдлаа.
                  </li>
                  <li>
                    <span>[ SUCCESS ]</span> Нууц зурвас нээгдлээ.
                  </li>
                  <li>
                    <span>[ REWARD ]</span> Наранцэцгийн үр оллоо.
                  </li>
                </ul>
                <p className="packet-letter" data-packet-message>
                  <strong>{packetGreeting.greeting}</strong>
                  <br />
                  {packetGreeting.message} {packetGreeting.signature}
                </p>
              </div>
            </div>
          ) : (
            <div className="network-feedback" aria-live="polite">
              {notice && <p className="input-error">{notice}</p>}
              {hint && nextNode && (
                <p className="field-note">
                  Дараагийн зангилаа · <strong>{nodes[nextNode].title}</strong>
                </p>
              )}
            </div>
          )}
        </div>
        <div className="action-row network-actions">
          {!solved && (
            <button
              className="button button-secondary"
              type="button"
              onClick={() => {
                setHint(!hint);
                setNotice("");
              }}
              aria-pressed={hint}
            >
              <CircleHelp size={17} aria-hidden="true" /> Сэжүүр
            </button>
          )}
          <button
            className="button button-secondary"
            type="button"
            onClick={reset}
          >
            <RotateCcw size={17} aria-hidden="true" /> Шинээр оролдох
          </button>
          {solved ? (
            <NextAction>Үргэлжлүүлэх</NextAction>
          ) : (
            <button
              className="button button-quiet"
              type="button"
              onClick={next}
            >
              <SkipForward size={17} aria-hidden="true" /> Даалгаврыг алгасах
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
