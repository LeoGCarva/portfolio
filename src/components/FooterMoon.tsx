"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import map from "@/assets/moon/footer-map.webp";
import still from "@/assets/moon/footer-still.webp";
import { startFooterMoon } from "@/lib/footer-moon";
import { textLinkClass } from "./buttons";
import { PauseIcon, PlayIcon } from "./icons";

/**
 * The Moon that leads back to the top, going through its phases, and its pause button.
 * The still image shows until it runs, and stays when it can't (see footer-moon.ts).
 * The map is loaded from its own file, not through the image optimizer: it is data.
 */
export function FooterMoon() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const moonRef = useRef<ReturnType<typeof startFooterMoon> | null>(null);
  const [live, setLive] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!canvasRef.current) return;
    const moon = startFooterMoon(canvasRef.current, map.src, setLive);
    moonRef.current = moon;
    return () => moon.stop();
  }, []);

  function togglePause() {
    moonRef.current?.setPaused(!paused);
    setPaused(!paused);
  }

  return (
    <div className="relative">
      <a href="#top" draggable={false} className="flex flex-col items-center focus-visible:-outline-offset-4">
        <span className="flex h-[clamp(230px,32vw,400px)] w-full items-center justify-center">
          {/* touch-pan-y: a finger can drag the light sideways and still scroll the page. */}
          <span className="relative block aspect-square w-[clamp(140px,10.4vw,200px)] touch-pan-y">
            <Image src={still} alt="" fill sizes="200px" draggable={false} />
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className={`absolute inset-0 size-full transition-opacity duration-[900ms] ${live ? "" : "opacity-0"}`}
            />
          </span>
        </span>
        <span className={`relative -mt-4 px-4 ${textLinkClass}`}>Back to top</span>
      </a>
      {live && (
        // On the page's right margin, like the hero's pause button.
        <button
          type="button"
          onClick={togglePause}
          aria-label={paused ? "Resume the Moon" : "Pause the Moon"}
          className="absolute right-[calc(max(clamp(20px,5vw,64px),(100vw-1344px)/2)-16px)] -bottom-0.5 flex size-12 cursor-pointer items-center justify-center rounded-full transition-[scale] duration-[160ms] ease-out-quint focus-visible:rounded-full active:scale-[0.97]"
        >
          {paused ? <PlayIcon /> : <PauseIcon />}
        </button>
      )}
    </div>
  );
}
