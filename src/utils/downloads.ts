import { greeting } from "@/data/greeting";
import { gift } from "@/data/personalization";

export type DownloadKind = "voucher" | "greeting";
const sans = '"Noto Sans Variable", sans-serif';
const serif = '"Noto Serif Variable", Georgia, serif';
const mono = '"JetBrains Mono", monospace';

function drawEmblem(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
) {
  context.save();
  context.translate(x, y);
  context.scale(scale, scale);
  context.fillStyle = "#342819";
  context.strokeStyle = "#a87f3a";
  context.lineWidth = 1.25;
  context.beginPath();
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i - Math.PI / 2;
    context.lineTo(Math.cos(angle) * 30, Math.sin(angle) * 30);
  }
  context.closePath();
  context.fill();
  context.stroke();
  context.fillStyle = "#f5c451";
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * 2 * Math.PI;
    context.beginPath();
    context.ellipse(
      Math.cos(angle) * 11.4,
      Math.sin(angle) * 11.4,
      4.8,
      2.3,
      angle,
      0,
      2 * Math.PI,
    );
    context.fill();
  }
  context.beginPath();
  context.arc(0, 0, 3.8, 0, 2 * Math.PI);
  context.fill();
  context.fillStyle = "#83e1e8";
  context.fillRect(15, -18, 2, 2);
  context.fillRect(-17, 16, 2, 2);
  context.restore();
}

function canvasFrame(canvas: HTMLCanvasElement, height: number) {
  canvas.width = 1200;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas is unavailable");
  context.fillStyle = "#081423";
  context.fillRect(0, 0, canvas.width, height);
  const light = context.createRadialGradient(960, 180, 30, 960, 180, 920);
  light.addColorStop(0, "#473727");
  light.addColorStop(1, "#10182100");
  context.fillStyle = light;
  context.fillRect(0, 0, canvas.width, height);
  context.strokeStyle = "#9b7d4a";
  context.lineWidth = 2;
  context.strokeRect(33, 33, canvas.width - 66, height - 66);
  context.strokeStyle = "#5d685f";
  context.strokeRect(48, 48, canvas.width - 96, height - 96);
  drawEmblem(context, 111, 107, 1.3);
  context.font = `24px ${mono}`;
  context.fillStyle = "#d4e3e8";
  context.fillText("OPERATION SUNFLOWER", 175, 116);
  return context;
}

function drawVoucher(canvas: HTMLCanvasElement) {
  const context = canvasFrame(canvas, 675);
  const { voucher } = gift;
  context.strokeStyle = "#8f9da2";
  context.setLineDash([5, 9]);
  context.beginPath();
  context.moveTo(852, 69);
  context.lineTo(852, 606);
  context.stroke();
  context.setLineDash([]);
  drawEmblem(context, 1008, 299, 2.72);
  context.fillStyle = "#edc878";
  context.font = `24px ${mono}`;
  context.fillText(voucher.title, 88, 226);
  context.fillStyle = "#fff8ea";
  context.font = `650 61px ${serif}`;
  context.fillText(voucher.item, 83, 316, 734);
  context.font = `30px ${sans}`;
  context.fillStyle = "#d4dce3";
  context.fillText(`Хүлээн авагч: ${gift.recipient.full}`, 88, 399, 730);
  context.fillText(
    `Хүчинтэй хугацаа: ${gift.celebrationYear} он`,
    88,
    447,
    730,
  );
  context.fillText(`Үнэ: ${voucher.price}`, 88, 495, 730);
  context.font = `26px ${mono}`;
  context.fillStyle = "#f7d685";
  context.fillText(`Код: ${voucher.code}`, 88, 570, 740);
  context.textAlign = "center";
  context.fillText(String(gift.celebrationYear), 1008, 455);
}

function wrapText(
  context: CanvasRenderingContext2D,
  text: string,
  width: number,
) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/u)) {
    const next = line ? `${line} ${word}` : word;
    if (line && context.measureText(next).width > width) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawGreeting(canvas: HTMLCanvasElement) {
  const sample = canvas.getContext("2d");
  if (!sample) throw new Error("Canvas is unavailable");
  sample.font = `31px ${serif}`;
  const lines = [...greeting.paragraphs, greeting.developerNote].map(
    (paragraph) => wrapText(sample, paragraph, 1016),
  );
  const length = lines.reduce(
    (sum, paragraph) => sum + paragraph.length * 48 + 22,
    0,
  );
  const context = canvasFrame(canvas, 500 + length);
  context.fillStyle = "#edc878";
  context.font = `48px ${serif}`;
  context.fillText(greeting.opening, 88, 235, 1017);
  context.fillStyle = "#f2e8dc";
  context.font = `31px ${serif}`;
  let y = 322;
  for (const [index, paragraph] of lines.entries()) {
    if (index === greeting.paragraphs.length) context.fillStyle = "#ead2a7";
    for (const line of paragraph) {
      context.fillText(line, 88, y, 1016);
      y += 48;
    }
    y += 22;
  }
  context.fillStyle = "#ffdb88";
  context.fillText(greeting.closing, 88, y + 22, 1016);
  context.fillText(greeting.signature, 88, y + 84, 1016);
}

export async function downloadPng(kind: DownloadKind) {
  await Promise.all([
    document.fonts.load(`31px ${serif}`, "Шинэ оны мэнд хүргэе, Ө Ү Ё"),
    document.fonts.load(`650 61px ${serif}`, "Caramel Latte"),
    document.fonts.load(`30px ${sans}`, "Хүлээн авагч ₮"),
    document.fonts.load(`26px ${mono}`, "Код SUNFLOWER"),
  ]);
  const canvas = document.createElement("canvas");
  if (kind === "voucher") drawVoucher(canvas);
  else drawGreeting(canvas);
  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (result) =>
        result ? resolve(result) : reject(new Error("PNG encoding failed")),
      "image/png",
    );
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `operation-sunflower-${kind}-${gift.celebrationYear}.png`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 8000);
}
