"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Book } from "@/data/books";
import { useBookTheme } from "@/components/providers/BookThemeProvider";

type BookCardProps = {
  book: Book;
  index: number;
};

export function BookCard({ book, index }: BookCardProps) {
  const { setPreviewTheme } = useBookTheme();

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      onMouseEnter={() => setPreviewTheme(book.theme)}
      onMouseLeave={() => setPreviewTheme(null)}
      onFocus={() => setPreviewTheme(book.theme)}
      onBlur={() => setPreviewTheme(null)}
      className="group"
    >
      <Link
        href={`/books/${book.slug}`}
        className="block rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-5 backdrop-blur-md transition-all duration-400 hover:scale-[1.02] hover:shadow-[0_0_40px_var(--glow)] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <div className="relative mb-5 aspect-[3/4] overflow-hidden rounded-xl border border-[var(--card-border)]">
          <Image
            src={book.coverImage}
            alt={book.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)]/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
        </div>

        {book.series && (
          <span className="mb-2 inline-block rounded-full border border-[var(--card-border)] px-3 py-0.5 text-xs text-fg-muted">
            {book.series}
          </span>
        )}

        <h3 className="font-display text-xl font-semibold text-fg md:text-2xl">
          {book.title}
        </h3>

        {book.subtitle && (
          <p className="mt-1 text-sm text-fg-muted">{book.subtitle}</p>
        )}

        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-fg-muted">
          {book.highlights[0]}
        </p>

        <span className="mt-4 inline-flex items-center gap-1 text-sm text-accent transition-gap group-hover:gap-2">
          ดูรายละเอียด
          <span aria-hidden>→</span>
        </span>
      </Link>
    </motion.article>
  );
}
