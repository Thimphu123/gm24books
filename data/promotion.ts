export type Promotion = {
  id: string;
  title: string;
  description: string;
  badge?: string;
  date?: string;
  link?: string;
  linkLabel?: string;
};

export const promotions: Promotion[] = [
  {
    id: "launch",
    title: "เปิดตัวชุดหนังสือ เอื้อมพระเกี้ยว ๑๘",
    description:
      "พบกับ รุจน์โรจน์รุ่งรวี และ ดุษฎีดวงดารา สองเล่มแรกในชุดที่นำเสนอเรื่องราวนักคณิตศาสตร์กรีกและยุโรปอย่างเข้าถึงง่าย",
    badge: "ใหม่",
    date: "เร็วๆ นี้",
    link: "/books/rujron-roj-rungrawee",
    linkLabel: "ดูรายละเอียด",
  },
  {
    id: "zenith",
    title: "Zenith XXI — จุดสูงสุดแห่งจักรวาล",
    description:
      "หนังสือเล่มพิเศษธีมอวกาศสีม่วง-น้ำเงิน สำหรับผู้อ่านที่รักจินตนาการและวิทยาศาสตร์อวกาศ",
    badge: "พิเศษ",
    link: "/books/zenith-xxi",
    linkLabel: "สำรวจ Zenith XXI",
  },
  {
    id: "bundle",
    title: "โปรโมชันชุดรวม 3 เล่ม",
    description:
      "[รายละเอียดโปรโมชัน — กรุณาใส่ราคาและเงื่อนไขเมื่อพร้อม] สั่งซื้อครบทั้งสามเล่มในราคาพิเศษ",
    badge: "โปรโมชัน",
    date: "TBD",
    link: "/contact",
    linkLabel: "สอบถามเพิ่มเติม",
  },
];
