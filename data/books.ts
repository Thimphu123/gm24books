import type { BookTheme } from "@/lib/themes";

export type Book = {
  slug: string;
  title: string;
  series?: string;
  subtitle?: string;
  theme: Exclude<BookTheme, "default">;
  coverImage: string;
  synopsis: string;
  highlights: string[];
  mathematicians?: string[];
  tags: string[];
};

export const books: Book[] = [
  {
    slug: "rujron-roj-rungrawee",
    title: "รุจน์โรจน์รุ่งรวี",
    series: "เอื้อมพระเกี้ยว ๑๘",
    subtitle: "เรื่องราวนักคณิตศาสตร์กรีก",
    theme: "greek",
    coverImage: "/covers/rujron-roj-rungrawee.svg",
    synopsis:
      "หนังสือเล่มนี้พาคุณย้อนกลับไปสู่ยุคแห่งปัญญาของกรีก ตั้งแต่ทฤษฎีบทของพีทาโกรัส ไปจนถึงเรขาคณิตของอุิด ผ่านการเล่าเรื่องที่เข้าใจง่ายและสวยงาม เหมาะสำหรับผู้ที่ต้องการสำรวจรากฐานของคณิตศาสตร์สมัยใหม่",
    highlights: [
      "เรื่องราวนักคณิตศาสตร์กรีกในยุคโบราณ",
      "ภาพประกอบและแบบเรขาคณิตสไตล์คลาสสิก",
      "เชื่อมโยงแนวคิดโบราณกับคณิตศาสตร์ปัจจุบัน",
    ],
    mathematicians: [
      "พีทาโกรัส",
      "อุิด",
      "อาร์คิมิดีส",
      "ทาเลส",
      "ดีออฟันทัส",
    ],
    tags: ["คณิตศาสตร์", "กรีก", "ประวัติศาสตร์"],
  },
  {
    slug: "dusadee-duangdara",
    title: "ดุษฎีดวงดารา",
    series: "เอื้อมพระเกี้ยว ๑๘",
    subtitle: "เรื่องราวนักคณิตศาสตร์ยุโรป",
    theme: "european",
    coverImage: "/covers/dusadee-duangdara.svg",
    synopsis:
      "เดินทางข้ามทวีปสู่ยุโรปยุคเรเนซองส์และยุคเปิดโลก ติดตามชีวิตและผลงานของนักคณิตศาสตร์ผู้ยิ่งใหญ่ที่หล่อหลอมวิทยาศาสตร์สมัยใหม่ ตั้งแต่การคำนวณดาราศาสตร์จนถึงทฤษฎีจำนวน",
    highlights: [
      "นักคณิตศาสตร์ยุโรปยุคเรเนซองส์และยุคใหม่ต้น",
      "บรรยากาศห้องสมุดและหอคอยนักปราชญ์",
      "แนวคิดที่เปลี่ยนโลกของวิทยาศาสตร์",
    ],
    mathematicians: [
      "เลออนฮาร์ด ออยเลอร์",
      "คาร์ล ฟรีดริช เกาส์",
      "เบลส ปาสกาล",
      "ไอแซก นิวตัน",
      "เรอเน เดสการ์ต",
    ],
    tags: ["คณิตศาสตร์", "ยุโรป", "ประวัติศาสตร์"],
  },
  {
    slug: "zenith-xxi",
    title: "Zenith XXI",
    subtitle: "จุดสูงสุดแห่งจักรวาล",
    theme: "cosmic",
    coverImage: "/covers/zenith-xxi.svg",
    synopsis:
      "ก้าวสู่ขอบฟ้าของจักรวาลด้วย Zenith XXI — นวนิยายและแนวคิดที่ผสมผสานวิทยาศาสตร์อวกาศกับจินตนาการอนาคต สำรวจความลึกของจักรวาลผ่านเลนส์สีม่วงและน้ำเงินแห่งอวกาศไร้ขอบเขต",
    highlights: [
      "ธีมอวกาศสีม่วง-น้ำเงินแบบไซไฟ",
      "เรื่องราวแห่งอนาคตและการสำรวจจักรวาล",
      "ดีไซน์ล้ำสมัยสไตล์มินิมอลฟิวเจอร์ริสติก",
    ],
    tags: ["นวนิยาย", "อวกาศ", "ไซไฟ"],
  },
];

export function getBookBySlug(slug: string): Book | undefined {
  return books.find((b) => b.slug === slug);
}

export function getAdjacentBooks(slug: string): {
  prev: Book | null;
  next: Book | null;
} {
  const index = books.findIndex((b) => b.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? books[index - 1] : null,
    next: index < books.length - 1 ? books[index + 1] : null,
  };
}
