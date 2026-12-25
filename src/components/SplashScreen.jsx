import { useEffect, useRef, useState } from "react";
import SlayxLogo from "./SlayxLogo";

export default function SplashScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState("enter"); // enter -> lockup -> tagline -> wipe
  const onCompleteRef = useRef(onComplete);
  const finishedRef = useRef(false);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const duration = 6400;
    const start = performance.now();
    let frameId;

    const finish = () => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      onCompleteRef.current?.();
    };

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setProgress(pct);

      if (elapsed >= 5650) {
        setPhase("wipe");
      } else if (elapsed >= 4250) {
        setPhase("tagline");
      } else if (elapsed >= 2550) {
        setPhase("lockup");
      }

      if (elapsed < duration) {
        frameId = requestAnimationFrame(tick);
      } else {
        finish();
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, []);

  const letters = "SLAYX".split("");
  const isLockedUp =
    phase === "lockup" || phase === "tagline" || phase === "wipe";
  const showTagline = phase === "tagline" || phase === "wipe";

  const handleSkip = () => {
    setPhase("wipe");
    window.setTimeout(() => {
      if (!finishedRef.current) {
        finishedRef.current = true;
        onCompleteRef.current?.();
      }
    }, 450);
  };

  return (
    <div
      className={`splash-screen phase-${phase}`}
      role="dialog"
      aria-label="SLAYX intro"
    >
      <div className="splash-curtain splash-curtain-top" />
      <div className="splash-curtain splash-curtain-bottom" />

      <div className="splash-stage">
        <div className={`splash-lockup ${isLockedUp ? "is-side" : "is-center"}`}>
          <div className="splash-logo-slot">
            <SlayxLogo size={144} animated />
          </div>

          <div className="splash-wordmark-wrap">
            <div className="splash-wordmark" aria-label="SLAYX">
              {letters.map((char, i) => (
                <span
                  key={`${char}-${i}`}
                  className={`splash-letter ${isLockedUp ? "visible" : ""}`}
                  style={{ transitionDelay: `${i * 110}ms` }}
                >
                  {char}
                </span>
              ))}
            </div>
          </div>
        </div>

        <p className={`splash-tagline ${showTagline ? "visible" : ""}`}>
          DON&apos;T JUST EXIST. SLAY DIGITALLY.
        </p>
      </div>

      <div className="splash-telemetry">
        <span>SYS.INIT // {Math.round(progress).toString().padStart(2, "0")}%</span>
        <div className="splash-bar-track">
          <div className="splash-bar-fill" style={{ width: `${progress}%` }} />
        </div>
        <button type="button" className="splash-skip" onClick={handleSkip}>
          Skip Intro
        </button>
      </div>
    </div>
  );
}