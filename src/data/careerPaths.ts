import {
  Binary,
  Cable,
  Fingerprint,
  LockKeyhole,
  Radar,
  Server,
  ShieldCheck,
  Terminal,
} from "lucide-react";

export const careerPaths = [
  {
    id: "networking",
    title: "Computer Networking",
    group: 0,
    icon: Cable,
    text: "Төхөөрөмжүүд хоорондоо хэрхэн холбогдож, мэдээлэл хэрхэн дамждагийг ойлгох суурь.",
  },
  {
    id: "systems",
    title: "Linux and Systems",
    group: 0,
    icon: Terminal,
    text: "Үйлдлийн систем, серверийн өдөр тутмын ажиллагаа, тохиргоо, бүртгэлийг ойлгож сурах чиглэл.",
  },
  {
    id: "foundations",
    title: "Security Fundamentals",
    group: 1,
    icon: LockKeyhole,
    text: "Мэдээллийн нууцлал, бүрэн бүтэн байдал, хүртээмж болон эрсдэлийн үндсийг судална.",
  },
  {
    id: "network-defense",
    title: "Network Security",
    group: 2,
    icon: ShieldCheck,
    text: "Сүлжээг хэсэгчлэх, хандалтыг удирдах, хэвийн бус урсгалыг таних замаар холболтыг хамгаална.",
  },
  {
    id: "ethical",
    title: "Ethical Hacking",
    group: 2,
    icon: Fingerprint,
    text: "Зөвшөөрөгдсөн хүрээнд системийн сул талыг үнэлж, засахад нь туслах чиглэл.",
  },
  {
    id: "red",
    title: "Red Team",
    group: 3,
    icon: Radar,
    text: "Урьдчилан тохирсон сургуулилтаар байгууллагын хамгаалалтыг үнэлж, сайжруулах боломжийг тодорхойлдог баг.",
  },
  {
    id: "blue",
    title: "Blue Team",
    group: 3,
    icon: Server,
    text: "Аюулын шинж тэмдгийг ажиглаж, сэжигтэй үйл явдлыг шинжилж, хамгаалалтаа сайжруулдаг баг.",
  },
  {
    id: "engineering",
    title: "Security Engineering",
    group: 3,
    icon: Binary,
    text: "Системийг анхнаас нь аюулгүйгээр төлөвлөж, найдвартай хамгаалалт бүтээх чиглэл.",
  },
] as const;
