export const gift = {
  project: "Operation Sunflower",
  recipient: {
    full: "Б. Анхтогос",
    first: "Анхтогос",
    aliases: [
      "Анхтогос",
      "Б. Анхтогос",
      "Б.Анхтогос",
      "Anhtogos",
      "B. Anhtogos",
      "Ankhtogos",
      "B. Ankhtogos",
    ],
    university: "МУИС",
    major: "Компьютерын сүлжээ",
    year: "II курс",
    interest: "Cybersecurity",
  },
  developer: "Лхагва",
  previousYear: 2026,
  celebrationYear: 2027,
  releaseDate: "2026-12-31",
  timezone: "Asia/Ulaanbaatar",
  countdownAt: "2027-01-01T00:00:00+08:00",
  showCountdown: true,
  slogan: "Шинэ он. Шинэ боломж. Шинэ аялал.",
  voucher: {
    enabled: true,
    title: "COFFEE VOUCHER",
    item: "1 × Caramel Latte",
    price: "0₮",
    code: "SUNFLOWER-2027",
    message: "Хэзээ нэг өдөр зав таарвал жинхэнэ кофе авч өгье. :)",
  },
  optionalScenes: { cafe: true, wish: true, gift: true },
} as const;

export const animationQuality = {
  auto: {
    pixelRatio: 1.5,
    mobilePixelRatio: 1.15,
    particles: 1,
    shadowMap: 512,
  },
  low: { pixelRatio: 1, mobilePixelRatio: 1, particles: 0.42, shadowMap: 0 },
  high: {
    pixelRatio: 1.85,
    mobilePixelRatio: 1.45,
    particles: 1.35,
    shadowMap: 1024,
  },
} as const;

export type GraphicsQuality = keyof typeof animationQuality;
