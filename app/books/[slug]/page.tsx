import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  books,
  getAdjacentBooks,
  getBookBySlug,
} from "@/data/books";
import { BookDetailLayout } from "@/components/books/BookDetailLayout";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return books.map((book) => ({ slug: book.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const book = getBookBySlug(slug);
  if (!book) return { title: "ไม่พบหนังสือ" };

  return {
    title: book.title,
    description: book.synopsis.slice(0, 160),
  };
}

export default async function BookPage({ params }: PageProps) {
  const { slug } = await params;
  const book = getBookBySlug(slug);

  if (!book) {
    notFound();
  }

  const { prev, next } = getAdjacentBooks(slug);

  return <BookDetailLayout book={book} prev={prev} next={next} />;
}
