"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import color from "@/assets/moon/hero-color.webp";
import relief from "@/assets/moon/hero-relief.webp";
import { startMoonScene } from "@/lib/moon-scene";
import { PauseIcon, PlayIcon } from "./icons";

/**
 * The sunrise behind the hero's text (`children`) and its pause button.
 * The two maps are loaded from their own files, not through the image optimizer: they are
 * data for the shader, and recompressing them would change the relief.
 */
export function HeroScene({ children }: { children: ReactNode }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<ReturnType<typeof startMoonScene> | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas?.closest<HTMLElement>(".hero");
    if (!canvas || !hero) return;
    const scene = startMoonScene(hero, canvas, { relief: relief.src, color: color.src });
    sceneRef.current = scene;
    return () => scene.stop();
  }, []);

  function togglePause() {
    sceneRef.current?.setPaused(!paused);
    setPaused(!paused);
  }

  return (
    <>
      <canvas ref={canvasRef} aria-hidden="true" className="hero-canvas" />
      {children}
      {/* Hidden by hero.css unless the scene is playing. */}
      <button
        type="button"
        onClick={togglePause}
        aria-label={paused ? "Resume the sunrise" : "Pause the sunrise"}
        className="hero-control hero-pause"
      >
        {paused ? <PlayIcon /> : <PauseIcon />}
      </button>
    </>
  );
}
