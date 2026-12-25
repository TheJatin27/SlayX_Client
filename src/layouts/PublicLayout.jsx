import {
  useCallback,
  useEffect,
  useState,
} from "react";

import {
  Outlet,
  useLocation,
} from "react-router-dom";

import {
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SplashScreen from "../components/SplashScreen";
import SmoothScroll from "../components/SmoothScroll";
import PageTransition from "../components/PageTransition";

export default function PublicLayout() {
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  const [showSplash, setShowSplash] =
    useState(!reduceMotion);

  const [scrollPct, setScrollPct] =
    useState(0);

  const [cursor, setCursor] = useState({
    x: -100,
    y: -100,
    hover: false,
  });

  const completeSplash = useCallback(() => {
    setShowSplash(false);
  }, []);

  const replaySplash = useCallback(() => {
    setShowSplash(true);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const max =
        document.documentElement.scrollHeight -
        window.innerHeight;

      const pct =
        max > 0
          ? (window.scrollY / max) * 100
          : 0;

      setScrollPct(
        Math.min(100, Math.max(0, pct))
      );
    };

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    window.addEventListener("resize", onScroll);

    onScroll();

    return () => {
      window.removeEventListener(
        "scroll",
        onScroll
      );

      window.removeEventListener(
        "resize",
        onScroll
      );
    };
  }, []);

  useEffect(() => {
    if (reduceMotion) return;

    const onMove = (event) => {
      if (!(event.target instanceof Element)) {
        return;
      }

      const interactive = Boolean(
        event.target.closest(
          "a, button, input, textarea, select"
        )
      );

      setCursor({
        x: event.clientX,
        y: event.clientY,
        hover: interactive,
      });
    };

    window.addEventListener("mousemove", onMove, {
      passive: true,
    });

    return () =>
      window.removeEventListener(
        "mousemove",
        onMove
      );
  }, [reduceMotion]);

  return (
    <div className="sx-site-shell">
      <SmoothScroll />

      <AnimatePresence>
        {showSplash && (
          <SplashScreen
            key="splash"
            onComplete={completeSplash}
          />
        )}
      </AnimatePresence>

      <div
        className="film-grain"
        aria-hidden="true"
      />

      <div
        className="scroll-progress-bar"
        style={{ width: `${scrollPct}%` }}
        aria-hidden="true"
      />

      {!reduceMotion && (
        <div
          className={`custom-cursor ${
            cursor.hover ? "is-hovering" : ""
          }`}
          style={{
            left: cursor.x,
            top: cursor.y,
          }}
          aria-hidden="true"
        />
      )}

      <div
        className="sx-ambient sx-ambient-one"
        aria-hidden="true"
      />

      <div
        className="sx-ambient sx-ambient-two"
        aria-hidden="true"
      />

      <Navbar
        scrollPct={scrollPct}
        onReplaySplash={replaySplash}
      />

      <main className="sx-main">
        <AnimatePresence
          mode="wait"
          initial={false}
          onExitComplete={() => {
            window.scrollTo({
              top: 0,
              behavior: "instant",
            });
          }}
        >
          <PageTransition
            key={location.pathname}
          >
            <Outlet context={{ scrollPct }} />
          </PageTransition>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}