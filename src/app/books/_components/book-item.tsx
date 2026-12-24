import Image from "next/image";
import {
  ArrowTopRightIcon,
  StarFilledIcon,
  StarIcon,
} from "@radix-ui/react-icons";
import { Book } from "@/types/portfolio";

interface BookItemProps {
  book: Book;
}

const MAX_RATING = 5;

function StarRating({ rating }: { rating: number }) {
  return (
    <div
      className="flex items-center gap-0.5 text-amber-500 dark:text-amber-400"
      aria-label={`Avaliação: ${rating} de ${MAX_RATING}`}
    >
      {Array.from({ length: MAX_RATING }, (_, index) =>
        index < rating ? (
          <StarFilledIcon key={index} className="h-3.5 w-3.5" />
        ) : (
          <StarIcon key={index} className="h-3.5 w-3.5 opacity-35" />
        ),
      )}
    </div>
  );
}

export function BookItem({ book }: BookItemProps) {
  return (
    <article className="group flex h-full flex-col justify-between gap-4">
      <div className="flex flex-col gap-3">
        <a
          href={book.amazonUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="block"
          className="relative block aspect-[2/3] w-36 overflow-hidden rounded-md bg-surface-muted shadow-md shadow-black/10 ring-1 ring-line/60 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 dark:shadow-black/40"
        >
          <Image
            src={book.coverUrl}
            fill
            sizes="144px"
            className="object-cover"
            alt={book.fullTitle}
          />
        </a>

        <div className="space-y-1.5 pt-1">
          <h3 className="text-base font-bold leading-snug tracking-tight text-ink">
            {book.title}
          </h3>
          <StarRating rating={book.rating} />
          <p className="font-mono text-xs text-ink-muted/85">{book.author}</p>
        </div>

        <p className="text-sm leading-relaxed text-ink-muted">{book.note}</p>
      </div>

      <div className="pt-1">
        <a
          href={book.amazonUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="block"
          className="group/btn inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3.5 py-2 text-xs font-medium text-ink shadow-[0_2px_0_rgb(var(--line))] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-ink/40 hover:bg-surface-muted/60 active:translate-y-0"
        >
          <span>ver na Amazon</span>
          <ArrowTopRightIcon className="h-3.5 w-3.5 text-ink-muted transition-transform duration-200 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5 group-hover/btn:text-ink" />
        </a>
      </div>
    </article>
  );
}
