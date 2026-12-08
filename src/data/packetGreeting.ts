import { gift } from "./personalization";

export const packetGreeting = {
  greeting: `${gift.recipient.full}, шинэ оны мэнд хүргэе!`,
  message: `${gift.celebrationYear} онд чамайг сонин сайхан нээлтүүд хүлээж байг.`,
  signature: `— ${gift.developer}`,
};
