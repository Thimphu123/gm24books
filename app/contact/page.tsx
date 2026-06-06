import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "ติดต่อ",
  description: "ติดต่อ GM24 Books สำหรับสอบถามหรือสั่งซื้อหนังสือ",
};

export default function ContactPage() {
  return (
    <div className="relative z-10 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          title="ติดต่อเรา"
          subtitle="สอบถามข้อมูลหนังสือ โปรโมชัน หรือการสั่งซื้อ"
        />
        <ContactForm />
      </div>
    </div>
  );
}
