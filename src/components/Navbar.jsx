import { useState, useEffect } from "react";
import {
  Link,
  NavLink,
  useLocation,
} from "react-router-dom";

import {
  Menu,
  X,
  RotateCcw,
  ArrowUpRight,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

import SlayxLogo from "./SlayxLogo";
import "./Navbar.css";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Pricing", to: "/pricing" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar({
  scrollPct = 0,
  onReplaySplash,
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKey);

    return () =>
      window.removeEventListener("keydown", handleKey);
  }, []);

  const progress = Math.max(
    0,
    Math.min(100, Math.round(Number(scrollPct) || 0))
  );

  return (
    <header
      className={`sx-navbar ${
        scrolled ? "sx-navbar-scrolled" : ""
      }`}
    >
      <div
        className="sx-nav-progress"
        style={{ width: `${progress}%` }}
      />

      <div className="sx-nav-inner">

        {/* LOGO */}
        <Link
          to="/"
          className="sx-brand"
          aria-label="SLAYX Home"
        >
          <SlayxLogo size={40} />

          <span className="sx-brand-text">
            SLAYX<span className="sx-brand-dot">.</span>
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav
          className="sx-nav-links"
          aria-label="Main navigation"
        >
          {navItems.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `sx-nav-link ${
                  isActive ? "sx-active" : ""
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{label}</span>

                  {isActive && (
                    <motion.span
                      layoutId="slayx-active-nav"
                      className="sx-nav-indicator"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* RIGHT ACTIONS */}
        <div className="sx-nav-actions">

          <span className="sx-scroll-readout">
            {progress.toString().padStart(2, "0")}%
          </span>

          {onReplaySplash && (
            <button
              type="button"
              className="sx-intro-btn"
              onClick={onReplaySplash}
              title="Replay intro"
            >
              <RotateCcw size={14} />
              <span>Intro</span>
            </button>
          )}

          <Link
            to="/contact"
            className="sx-nav-cta"
          >
            <span>Let's Talk</span>
            <ArrowUpRight size={16} />
          </Link>

          {/* MOBILE TOGGLE */}
          <button
            type="button"
            className={`sx-mobile-toggle ${
              open ? "sx-menu-open" : ""
            }`}
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={
              open ? "Close menu" : "Open menu"
            }
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.nav
            className="sx-mobile-menu"
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{
              duration: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            aria-label="Mobile navigation"
          >
            {navItems.map(({ label, to }, index) => (
              <motion.div
                key={to}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{
                  delay: index * 0.04,
                  duration: 0.25,
                }}
              >
                <NavLink
                  to={to}
                  end={to === "/"}
                  className={({ isActive }) =>
                    `sx-mobile-link ${
                      isActive ? "sx-active" : ""
                    }`
                  }
                  onClick={() => setOpen(false)}
                >
                  <span>
                    <small>
                      {String(index + 1).padStart(2, "0")}
                    </small>

                    {label}
                  </span>

                  <ArrowUpRight size={22} />
                </NavLink>
              </motion.div>
            ))}

            <div className="sx-mobile-footer">
              <span>DIGITAL GROWTH & TECHNOLOGY</span>
              <span>EST. 2026</span>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}