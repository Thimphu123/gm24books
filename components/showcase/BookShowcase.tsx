import { books } from "@/data/books";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BookCard } from "./BookCard";

export function BookShowcase() {
  return (
    <section id="showcase" className="relative z-10 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          title="หนังสือของเรา"
          subtitle="สำรวจสามเล่มในธีมที่แตกต่าง — เอื้อมพระเกี้ยว ๑๘ และ Zenith XXI"
        />
        <div className="grid gap-8 md:grid-cols-3">
          {books.map((book, index) => (
            <BookCard key={book.slug} book={book} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
