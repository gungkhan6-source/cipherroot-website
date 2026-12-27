"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  /** Page of the game itself (static, same origin). */
  src: string;
  name: string;
  poster: string;
  /** Tailwind classes of the main button, from the game's theme. */
  buttonClass: string;
};

type LockableOrientation = ScreenOrientation & { lock?: (orientation: string) => Promise<void> };

/**
 * The game in a window on its page, with a full screen button. Nothing is
 * downloaded until the visitor presses play. On phones play goes straight to
 * full screen in landscape, because the window is too small for touch buttons.
 * The poster is a background, not an <img>, so in-image ads never cover it.
 */
export default function GamePlayer({ src, name, poster, buttonClass }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [started, setStarted] = useState(false);
  const [full, setFull] = useState(false);

  useEffect(() => {
    const update = () => {
      setFull(document.fullscreenElement === box.current && box.current !== null);
      frame.current?.focus();
    };
    document.addEventListener("fullscreenchange", update);
    return () => document.removeEventListener("fullscreenchange", update);
  }, []);

  async function openFull() {
    try {
      await box.current?.requestFullscreen({ navigationUI: "hide" });
      await (screen.orientation as LockableOrientation | undefined)?.lock?.("landscape");
    } catch {
      // Not every browser can go full screen or lock the orientation: the window still works.
    }
  }

  function start(fullScreen: boolean) {
    setStarted(true);
    if (fullScreen || window.matchMedia("(pointer: coarse)").matches) void openFull();
  }

  return (
    <div>
      <div
        ref={box}
        className={`relative w-full overflow-hidden bg-black ${full ? "h-full" : "aspect-video rounded-3xl border border-line shadow-2xl"}`}
      >
        {started ? (
          <iframe
            ref={frame}
            src={src}
            title={`${name} game`}
            allow="autoplay; fullscreen; gamepad"
            allowFullScreen
            onLoad={() => frame.current?.focus()}
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-cover bg-center opacity-50"
              style={{ backgroundImage: `url(${poster})` }}
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-4 sm:flex-row sm:gap-4">
              <button
                type="button"
                onClick={() => start(false)}
                className={`rounded-xl px-7 py-3 text-base font-bold text-ink shadow-lg transition sm:py-4 sm:text-lg ${buttonClass}`}
              >
                Play Here
              </button>
              <button
                type="button"
                onClick={() => start(true)}
                className="rounded-xl border border-line-strong bg-black/70 px-7 py-3 text-base font-bold text-ink transition hover:border-brand sm:py-4 sm:text-lg"
              >
                Play Full Screen
              </button>
            </div>
          </>
        )}
      </div>

      {started && (
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => void openFull()}
            className="rounded-xl border border-line-strong px-5 py-3 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand-light"
          >
            Full Screen
          </button>
          <p className="text-sm text-ink-muted">Click the game first if the keys do not respond. Esc leaves full screen.</p>
        </div>
      )}
    </div>
  );
}
