import Image from "next/image";
import { Maximize2 } from "lucide-react";

/**
 * A captioned artifact image inside a case study.
 *
 * Every prop is a string. next-mdx-remote forwards string attributes from MDX
 * but silently drops JSX expression props, so `width={1800}` would arrive as
 * undefined — the numbers are parsed here instead.
 *
 * The source images are light-background diagrams. They sit on an explicit
 * light surface so they do not glare against the dark theme, and the whole
 * figure links to the full-resolution file, because several of these are large
 * tables that are unreadable at column width on a phone.
 */
export function Figure({
  src,
  alt,
  width,
  height,
  caption,
  priority,
}: {
  src: string;
  alt: string;
  width: string;
  height: string;
  caption?: string;
  priority?: string;
}) {
  const w = Number(width);
  const h = Number(height);

  return (
    <figure className="my-10">
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${alt} — open full size`}
        className="group relative block overflow-hidden rounded-lg border border-border bg-[#fdfdfd] ring-offset-2 ring-offset-bg transition-colors hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Image
          src={src}
          alt={alt}
          width={Number.isFinite(w) ? w : 1600}
          height={Number.isFinite(h) ? h : 1000}
          priority={priority === "true"}
          sizes="(min-width: 1280px) 48rem, (min-width: 640px) 90vw, 100vw"
          className="h-auto w-full"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-2.5 top-2.5 flex items-center gap-1 rounded-full bg-fg/75 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-bg opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <Maximize2 className="size-2.5" /> Full size
        </span>
      </a>
      {caption && (
        <figcaption className="mt-2.5 text-xs leading-relaxed text-fg-faint">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
