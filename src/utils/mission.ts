import { gift } from "@/data/personalization";

export function normalizeName(value: string) {
  return value
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, "");
}

const acceptedNames = new Set(
  [gift.recipient.first, gift.recipient.full, ...gift.recipient.aliases].map(
    normalizeName,
  ),
);

export function isRecipientName(value: string) {
  return acceptedNames.has(normalizeName(value));
}

export function countdownAt(
  now: number,
  target = Date.parse(gift.countdownAt),
) {
  const total = Math.max(0, Math.ceil((target - now) / 1000));
  return {
    elapsed: now >= target,
    days: Math.floor(total / 86400),
    hours: Math.floor(total / 3600) % 24,
    minutes: Math.floor(total / 60) % 60,
    seconds: total % 60,
  };
}

export const seededRandom = (seed: number) => () => {
  seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
  return seed / 4294967296;
};
