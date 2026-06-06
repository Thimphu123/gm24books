import Link from "next/link";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[var(--card-border)] bg-[var(--bg-secondary)]/50">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-fg-muted md:flex-row md:px-6">
        <p>© {new Date().getFullYear()} GM24 Books. สงวนลิขสิทธิ์.</p>
        <div className="flex gap-6">
          <Link href="/promotion" className="transition-colors hover:text-fg">
            โปรโมชัน
          </Link>
          <Link href="/contact" className="transition-colors hover:text-fg">
            ติดต่อ
          </Link>
        </div>
      </div>
    </footer>
  );
}
