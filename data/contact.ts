export type ContactInfo = {
  organization: string;
  email: string;
  line?: string;
  instagram?: string;
  address?: string;
};

export const contactInfo: ContactInfo = {
  organization: "[ชื่อองค์กร / โรงเรียน]",
  email: "contact@gm24books.example",
  line: "@gm24books",
  instagram: "@gm24books",
  address: "[ที่อยู่ — กรุณาใส่ข้อมูลจริงเมื่อพร้อม]",
};
