import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll() {
  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let lenis;
    let frameId;

    const start = () => {
      if (media.matches) return;

      lenis = new Lenis({
        duration: 1.15,
        smoothWheel: true,
        syncTouch: false,
        anchors: true,
      });

      const animate = (time) => {
        lenis.raf(time);
        frameId = requestAnimationFrame(animate);
      };

      frameId = requestAnimationFrame(animate);
    };

    const stop = () => {
      if (frameId) cancelAnimationFrame(frameId);
      lenis?.destroy();
      lenis = null;
    };

    const onChange = () => {
      stop();
      start();
    };

    start();
    media.addEventListener("change", onChange);

    return () => {
      media.removeEventListener("change", onChange);
      stop();
    };
  }, []);

  return null;
}