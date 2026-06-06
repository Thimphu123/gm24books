import Link from "next/link";
import { BookShowcase } from "@/components/showcase/BookShowcase";

export default function HomePage() {
  return (
    <>
      <section className="relative z-10 flex min-h-[70vh] flex-col items-center justify-center px-4 py-24 text-center md:px-6">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-fg-muted">
          GM24 Books
        </p>
        <h1 className="font-display glow-text max-w-3xl text-4xl font-bold tracking-tight text-fg md:text-6xl">
          เอื้อมพระเกี้ยว ๑๘
          <span className="mt-2 block text-2xl font-normal text-fg-muted md:text-3xl">
            &amp; Zenith XXI
          </span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-fg-muted">
          สำรวจโลกแห่งคณิตศาสตร์และจักรวาล ผ่านหนังสือสามเล่มในดีไซน์มินิมอลล้ำสมัย
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="#showcase"
            className="rounded-full border border-[var(--card-border)] bg-[var(--card)] px-8 py-3 text-sm font-medium text-fg backdrop-blur-md transition-all hover:border-accent hover:shadow-[0_0_30px_var(--glow)]"
          >
            ดูหนังสือทั้งหมด
          </a>
          <Link
            href="/promotion"
            className="rounded-full border border-transparent bg-accent px-8 py-3 text-sm font-medium text-[var(--bg)] transition-opacity hover:opacity-90"
          >
            โปรโมชัน
          </Link>
        </div>
      </section>

      <BookShowcase />

      <section className="relative z-10 border-t border-[var(--card-border)] py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-6 px-4 text-center md:flex-row md:px-6">
          <p className="text-fg-muted">สนใจสั่งซื้อหรือสอบถามข้อมูลเพิ่มเติม?</p>
          <Link
            href="/contact"
            className="rounded-full border border-[var(--card-border)] px-6 py-2.5 text-sm text-fg transition-colors hover:border-accent hover:text-accent"
          >
            ติดต่อเรา →
          </Link>
        </div>
      </section>
    </>
  );
}
