import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowUp,
} from "lucide-react";

import Reveal from "./Reveal";
import SlayxLogo from "./SlayxLogo";

const pages = [
  ["Services", "/services"],
  ["Pricing", "/pricing"],
  ["Portfolio", "/portfolio"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

const divisions = [
  "SLAYX Tech",
  "SLAYX Digital",
  "SLAYX Creative",
  "SLAYX AI",
  "SLAYX Growth",
];

export default function Footer() {
  return (
    <footer className="sx-footer">
      <div className="container sx-footer-container">

        <Reveal>
          <div className="sx-footer-cta">
            <div>
              <span className="sx-eyebrow">
                HAVE SOMETHING IN MIND?
              </span>

              <h2>
                Let's make it
                <br />
                <span className="sx-gradient-text">
                  impossible to ignore.
                </span>
              </h2>
            </div>

            <Link
              to="/contact"
              className="sx-footer-arrow"
              aria-label="Start a project"
            >
              <ArrowUpRight size={42} strokeWidth={1.4} />
            </Link>
          </div>
        </Reveal>

        <div className="sx-footer-grid">
          <div className="sx-footer-brand">
            <Link to="/" className="nav-brand sx-brand">
              <SlayxLogo size={42} />
              <span>SLAYX<span className="sx-brand-dot">.</span></span>
            </Link>

            <p>
              Don't Just Exist. Slay Digitally.
              <br />
              Technology, creativity and growth
              under one roof.
            </p>
          </div>

          <div>
            <h4>EXPLORE</h4>

            {pages.map(([label, to]) => (
              <Link key={to} to={to}>
                {label}
              </Link>
            ))}
          </div>

          <div>
            <h4>DIVISIONS</h4>

            {divisions.map((division) => (
              <Link
                key={division}
                to={`/contact?service=${encodeURIComponent(division)}`}
              >
                {division}
              </Link>
            ))}
          </div>

          <div>
            <h4>LET'S BUILD</h4>

            <Link to="/contact">
              Start a Project
            </Link>

            <Link to="/offers">
              Current Offers
            </Link>
          </div>
        </div>

        <div className="sx-footer-bottom">
          <span>
            © {new Date().getFullYear()} SLAYX.
            All rights reserved.
          </span>

          <span>
            BUILT DIFFERENT. BY SLAYX.
          </span>

          <button
            type="button"
            className="sx-back-top"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            aria-label="Back to top"
          >
            Back to top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}