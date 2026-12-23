"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  /** YouTube video id. */
  id: string;
  title: string;
  poster: string;
  /** Accessible name of the play button. */
  playLabel: string;
  sizes?: string;
  className?: string;
};

/**
 * Click-to-load YouTube player: the page shows a local poster, and nothing is
 * requested from YouTube until the visitor presses play.
 */
export default function YouTubeVideo({ id, title, poster, playLabel, sizes = "100vw", className = "" }: Props) {
  const [started, setStarted] = useState(false);

  return (
    <div className={`relative aspect-video overflow-hidden rounded-2xl border border-line bg-black ${className}`}>
      {started ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setStarted(true)}
          aria-label={playLabel}
          className="group absolute inset-0 flex h-full w-full items-center justify-center"
        >
          <Image
            src={poster}
            alt=""
            fill
            sizes={sizes}
            className="object-cover opacity-80 transition duration-300 group-hover:scale-[1.02] group-hover:opacity-100"
          />
          <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-red-600 text-white shadow-xl shadow-black/50 transition group-hover:bg-red-500">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="ml-1 h-7 w-7">
              <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.1-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
