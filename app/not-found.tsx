import Link from "next/link";

export default function NotFound() {
  return (
    <div className="relative z-10 flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="font-display text-4xl font-bold text-fg">ไม่พบหน้า</h1>
      <p className="mt-4 text-fg-muted">หน้าที่คุณค้นหาไม่มีอยู่ในระบบ</p>
      <Link
        href="/"
        className="mt-8 rounded-full border border-[var(--card-border)] px-6 py-2.5 text-sm text-fg transition-colors hover:border-accent"
      >
        กลับหน้าแรก
      </Link>
    </div>
  );
}
