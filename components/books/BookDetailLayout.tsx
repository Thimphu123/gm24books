"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Book } from "@/data/books";
import { GlassPanel } from "@/components/ui/GlassPanel";

type BookDetailLayoutProps = {
  book: Book;
  prev: Book | null;
  next: Book | null;
};

export function BookDetailLayout({ book, prev, next }: BookDetailLayoutProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="relative z-10"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-20">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-fg-muted transition-colors hover:text-fg"
        >
          ← กลับหน้าแรก
        </Link>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-[var(--card-border)] shadow-[0_0_60px_var(--glow)]">
              <Image
                src={book.coverImage}
                alt={book.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {book.theme === "cosmic" && (
                <div
                  className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-[var(--accent)]/30"
                  style={{
                    boxShadow: "inset 0 0 60px var(--glow)",
                  }}
                />
              )}
            </div>
          </div>

          <div>
            {book.series && (
              <span className="mb-3 inline-block rounded-full border border-[var(--card-border)] px-4 py-1 text-sm text-fg-muted">
                {book.series}
              </span>
            )}

            <h1 className="font-display glow-text text-4xl font-bold tracking-tight text-fg md:text-5xl lg:text-6xl">
              {book.title}
            </h1>

            {book.subtitle && (
              <p className="mt-3 text-lg text-fg-muted">{book.subtitle}</p>
            )}

            <div className="mt-4 flex flex-wrap gap-2">
              {book.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[var(--card)] px-3 py-1 text-xs text-accent"
                >
                  {tag}
                </span>
              ))}
            </div>

            <GlassPanel className="mt-8">
              <h2 className="mb-3 font-display text-xl font-semibold text-fg">
                เรื่องย่อ
              </h2>
              <p className="leading-relaxed text-fg-muted">{book.synopsis}</p>
            </GlassPanel>

            <GlassPanel className="mt-6">
              <h2 className="mb-3 font-display text-xl font-semibold text-fg">
                จุดเด่น
              </h2>
              <ul className="space-y-2">
                {book.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2 text-fg-muted before:text-accent before:content-['•']"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </GlassPanel>

            {book.mathematicians && book.mathematicians.length > 0 && (
              <GlassPanel className="mt-6">
                <h2 className="mb-3 font-display text-xl font-semibold text-fg">
                  {book.theme === "greek"
                    ? "นักคณิตศาสตร์กรีก"
                    : "นักคณิตศาสตร์ยุโรป"}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {book.mathematicians.map((name) => (
                    <span
                      key={name}
                      className="rounded-lg border border-[var(--card-border)] px-3 py-1.5 text-sm text-fg"
                    >
                      {name}
                    </span>
                  ))}
                </div>
              </GlassPanel>
            )}
          </div>
        </div>

        <nav
          className="mt-16 flex flex-col gap-4 border-t border-[var(--card-border)] pt-8 sm:flex-row sm:justify-between"
          aria-label="หนังสือถัดไป"
        >
          {prev ? (
            <Link
              href={`/books/${prev.slug}`}
              className="group rounded-xl border border-[var(--card-border)] bg-[var(--card)] px-5 py-4 transition-colors hover:border-accent"
            >
              <span className="text-xs text-fg-muted">← ก่อนหน้า</span>
              <p className="font-display text-lg text-fg group-hover:text-accent">
                {prev.title}
              </p>
            </Link>
          ) : (
            <div />
          )}
          {next ? (
            <Link
              href={`/books/${next.slug}`}
              className="group rounded-xl border border-[var(--card-border)] bg-[var(--card)] px-5 py-4 text-right transition-colors hover:border-accent sm:ml-auto"
            >
              <span className="text-xs text-fg-muted">ถัดไป →</span>
              <p className="font-display text-lg text-fg group-hover:text-accent">
                {next.title}
              </p>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </div>
    </motion.div>
  );
}
