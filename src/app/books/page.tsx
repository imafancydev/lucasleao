import type { Metadata } from "next";
import { PORTFOLIO_BOOKS } from "@/data/books";
import { Book, BookKind } from "@/types/portfolio";
import { MainSection } from "@/components/layout/main-section";
import { PageHeader } from "@/components/layout/page-header";
import { BookItem } from "./_components/book-item";

export const metadata: Metadata = {
  title: "Livros",
};

interface BookShelfSection {
  kind: BookKind;
  heading: string;
}

const BOOK_SHELF_SECTIONS: BookShelfSection[] = [
  { kind: "technical", heading: "livros técnicos" },
  { kind: "non-technical", heading: "livros não técnicos" },
];

function getBooksByKind(books: Book[], kind: BookKind): Book[] {
  return books.filter((book) => book.kind === kind);
}

export default function BooksPage() {
  return (
    <MainSection className="text-2xl">
      <PageHeader
        title="Livros"
        subtitle="leituras que moldaram minha forma de pensar engenharia e produtividade"
      />

      <div className="mt-10 grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-12">
        {BOOK_SHELF_SECTIONS.map((section) => {
          const books = getBooksByKind(PORTFOLIO_BOOKS, section.kind);

          return (
            <section key={section.kind} className="flex flex-col gap-7">
              <h2 className="border-b border-line/70 pb-3 text-xl font-bold tracking-tight text-ink">
                {section.heading}
              </h2>

              <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2">
                {books.map((book) => (
                  <BookItem key={book.id} book={book} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </MainSection>
  );
}
