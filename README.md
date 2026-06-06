# GM24 Books — Thai Book Showcase

เว็บไซต์แสดงหนังสือชุด **เอื้อมพระเกี้ยว ๑๘** และ **Zenith XXI** ในดีไซน์มินิมอลล้ำสมัย

## หนังสือ

| หนังสือ | ธีม | เส้นทาง |
|---------|------|---------|
| รุจน์โรจน์รุ่งรวี | กรีก / นักคณิตศาสตร์กรีก | `/books/rujron-roj-rungrawee` |
| ดุษฎีดวงดารา | ยุโรป / นักคณิตศาสตร์ยุโรป | `/books/dusadee-duangdara` |
| Zenith XXI | อวกาศ ม่วง-น้ำเงิน | `/books/zenith-xxi` |

## เริ่มต้น

```bash
npm install
npm run dev
```

เปิด [http://localhost:3000](http://localhost:3000)

## แก้ไขเนื้อหา

แก้ไขได้โดยไม่ต้องแตะ component:

| ไฟล์ | เนื้อหา |
|------|---------|
| `data/books.ts` | ชื่อหนังสือ, เรื่องย่อ, นักคณิตศาสตร์, แท็ก |
| `data/team.ts` | คณะผู้จัดทำ |
| `data/promotion.ts` | โปรโมชัน |
| `data/contact.ts` | อีเมล, LINE, Instagram, ที่อยู่ |

### เปลี่ยนปกหนังสือ

วางไฟล์รูปจริงที่ `public/covers/` แล้วอัปเดต `coverImage` ใน `data/books.ts`:

```ts
coverImage: "/covers/rujron-roj-rungrawee.jpg",
```

## โครงสร้างธีม

- **default** — หน้าแรกและหน้าทั่วไป (มืด, ไซแอน)
- **greek** — รุจน์โรจน์รุ่งรวี (หินอ่อน, ทอง)
- **european** — ดุษฎีดวงดารา (กระดาษ, แดงเวิร์กันได, ทองเหลือง)
- **cosmic** — Zenith XXI (ม่วง, น้ำเงิน, ดาว)

ธีมเปลี่ยนอัตโนมัติเมื่อเข้าหน้ารายละเอียดหนังสือ หรือเมื่อ hover การ์ดบนหน้าแรก

## Build

```bash
npm run build
npm start
```

## เพิ่ม API สำหรับฟอร์มติดต่อ (อนาคต)

ปัจจุบันฟอร์มใช้ `mailto:` — หากต้องการส่งอีเมลจากเซิร์ฟเวอร์ สร้าง `app/api/contact/route.ts` และอัปเดต `components/contact/ContactForm.tsx`
