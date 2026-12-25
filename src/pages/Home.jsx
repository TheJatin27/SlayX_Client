import { useRef } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Megaphone,
  Palette,
  Bot,
  TrendingUp,
  Sparkles,
  Globe,
  Zap,
  CheckCircle2,
} from "lucide-react";

import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion";

import { Link } from "react-router-dom";
import MagneticButton from "../components/MagneticButton";

const services = [
  {
    number: "01",
    name: "SLAYX Tech",
    title: "Technology that works.",
    description:
      "Fast websites, custom web applications and clean admin dashboards built around your business.",
    icon: Code2,
    tags: ["Web Dev", "E-commerce", "Web Apps"],
  },
  {
    number: "02",
    name: "SLAYX Digital",
    title: "Get seen. Get remembered.",
    description:
      "Social media, performance marketing and campaigns that connect your brand with the right audience.",
    icon: Megaphone,
    tags: ["Social Media", "Meta Ads", "SEO"],
  },
  {
    number: "03",
    name: "SLAYX Creative",
    title: "Make them look twice.",
    description:
      "Distinctive visual identities, branding and digital creatives that make your business stand out.",
    icon: Palette,
    tags: ["Branding", "Design", "Creatives"],
  },
  {
    number: "04",
    name: "SLAYX AI",
    title: "Work smarter, not harder.",
    description:
      "AI chatbots and workflow automation that remove repetitive tasks and improve customer response.",
    icon: Bot,
    tags: ["AI Chatbots", "Automation", "Integrations"],
  },
  {
    number: "05",
    name: "SLAYX Growth",
    title: "Built to go beyond.",
    description:
      "Digital strategy, conversion optimisation and practical consulting for brands ready to scale.",
    icon: TrendingUp,
    tags: ["Strategy", "Conversions", "Growth"],
  },
];

const reasons = [
  {
    icon: Globe,
    title: "Everything under one roof.",
    description:
      "From your first impression to the technology behind it, we connect every piece seamlessly.",
  },
  {
    icon: Zap,
    title: "Modern by default.",
    description:
      "No outdated templates. No unnecessary clutter. Just crisp, future-ready digital solutions.",
  },
  {
    icon: CheckCircle2,
    title: "Built around your goals.",
    description:
      "Your business is unique. Your website, branding and strategy should be too.",
  },
];

const heroLines = ["DON'T JUST", "EXIST.", "SLAY DIGITALLY."];

const easeCurve = [0.22, 1, 0.36, 1];

export default function Home() {
  const reduceMotion = useReducedMotion();
  const homeRef = useRef(null);
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: homeRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroY = useTransform(heroScroll, [0, 1], [0, reduceMotion ? 0 : 75]);
  const heroOpacity = useTransform(heroScroll, [0, 0.85], [1, reduceMotion ? 1 : 0.15]);
  const orbY = useTransform(heroScroll, [0, 1], [0, reduceMotion ? 0 : -110]);
  const orbScale = useTransform(heroScroll, [0, 1], [1, reduceMotion ? 1 : 1.25]);

  return (
    <div className="sx-home" ref={homeRef}>
      {/* Live Top Scroll Progress Line */}
      <motion.div
        className="sx-top-progress"
        style={{ scaleX: smoothProgress }}
        aria-hidden="true"
      />

      {/* HERO SECTION */}
      <section className="sx-hero" ref={heroRef}>
        <div className="container sx-hero-container">
          <div className="sx-hero-grid-bg" />

          <motion.div
            className="sx-hero-orb"
            style={{ y: orbY, scale: orbScale }}
            animate={
              reduceMotion
                ? {}
                : { opacity: [0.45, 0.72, 0.45] }
            }
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            aria-hidden="true"
          />

          <motion.div
            className="sx-hero-content"
            style={{ y: heroY, opacity: heroOpacity }}
          >
            <motion.div
              className="sx-hero-label"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: easeCurve }}
            >
              <span className="sx-live-dot" />
              DIGITAL GROWTH &amp; TECHNOLOGY
              <span className="sx-label-divider" />
              EST. 2026
            </motion.div>

            <h1 className="sx-hero-title">
              {heroLines.map((line, index) => (
                <span className="sx-hero-line" key={line}>
                  <motion.span
                    className={index === 2 ? "sx-gradient-text" : ""}
                    initial={reduceMotion ? false : { opacity: 0, y: "105%" }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.7,
                      delay: 0.12 + index * 0.1,
                      ease: easeCurve,
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              className="sx-hero-description"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.42, ease: easeCurve }}
            >
              We build digital experiences that don&apos;t just look good — they
              work. Technology, creativity and growth engineered for brands ready
              to stand out.
            </motion.p>

            <motion.div
              className="sx-hero-actions"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.55, ease: easeCurve }}
            >
              <MagneticButton to="/contact">
                Start Your Project
                <ArrowUpRight size={17} />
              </MagneticButton>

              <MagneticButton
                to="/portfolio"
                className="sx-btn sx-btn-secondary"
              >
                Explore Our Work
                <ArrowRight size={16} />
              </MagneticButton>
            </motion.div>

            <motion.div
              className="sx-hero-bottom"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.75 }}
            >
              <span>INDEPENDENT DIGITAL STUDIO</span>
              <span className="sx-hero-bottom-line" />
              <span>BUILT FOR WHAT&apos;S NEXT.</span>
            </motion.div>
          </motion.div>

          <motion.div
            className="sx-hero-side-note"
            initial={reduceMotion ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.8, ease: easeCurve }}
          >
            <span>01 — 05</span>
            <span>DESIGN. BUILD. GROW.</span>
          </motion.div>
        </div>
      </section>

      {/* MOVING BRAND STRIP */}
      <section className="sx-marquee" aria-label="What we do">
        <div className="sx-marquee-track">
          {[0, 1].map((group) => (
            <div
              className="sx-marquee-group"
              key={group}
              aria-hidden={group === 1}
            >
              {[
                "STRATEGY",
                "DESIGN",
                "DEVELOPMENT",
                "MARKETING",
                "AUTOMATION",
              ].map((item) => (
                <span className="sx-marquee-item" key={item}>
                  <Sparkles size={14} />
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="sx-section sx-services">
        <div className="container">
          <motion.div
            className="sx-section-heading"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6, ease: easeCurve }}
          >
            <div>
              <span className="sx-eyebrow">01 / WHAT WE DO</span>
              <h2>
                Digital isn&apos;t
                <br />
                <span className="sx-gradient-text">one-dimensional.</span>
              </h2>
            </div>

            <p>
              Five connected capabilities. One clear purpose: helping your
              business show up better, work smarter and grow further.
            </p>
          </motion.div>

          <div className="sx-service-grid">
            {services.map(
              (
                { number, name, title, description, icon: Icon, tags },
                index
              ) => (
                <motion.article
                  className="sx-service-card"
                  key={number}
                  initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.06,
                    ease: easeCurve,
                  }}
                  whileHover={reduceMotion ? {} : { y: -4 }}
                >
                  <div className="sx-card-top">
                    <div className="sx-card-icon">
                      <Icon size={21} strokeWidth={1.7} />
                    </div>
                    <span className="sx-card-number">/{number}</span>
                  </div>

                  <div className="sx-card-body">
                    <span className="sx-card-name">{name}</span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>

                  <div className="sx-card-tags">
                    {tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <Link
                    to={`/contact?service=${encodeURIComponent(name)}`}
                    className="sx-card-link"
                    aria-label={`Get a quote for ${name}`}
                  >
                    Let&apos;s talk
                    <ArrowUpRight size={15} />
                  </Link>
                </motion.article>
              )
            )}

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.3, ease: easeCurve }}
              whileHover={reduceMotion ? {} : { y: -4 }}
              style={{ height: "100%" }}
            >
              <Link to="/services" className="sx-service-card sx-all-services">
                <div className="sx-card-icon">
                  <ArrowUpRight size={24} strokeWidth={1.6} />
                </div>

                <div>
                  <span className="sx-card-name">THE COMPLETE PICTURE</span>
                  <h3>
                    Good alone.
                    <br />
                    <span className="sx-gradient-text">Better together.</span>
                  </h3>
                  <p>Explore everything SLAYX can build for you.</p>
                </div>

                <span className="sx-explore-link">
                  Explore all services
                  <ArrowRight size={16} />
                </span>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* WHY SLAYX */}
      <section className="sx-section sx-why">
        <div className="container sx-why-inner">
          <motion.div
            className="sx-why-left"
            initial={reduceMotion ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: easeCurve }}
          >
            <span className="sx-eyebrow">02 / WHY SLAYX</span>

            <h2>
              The internet is loud.
              <br />
              <span className="sx-gradient-text">Be worth noticing.</span>
            </h2>

            <p>
              Being online isn&apos;t enough anymore. We bring design,
              technology and strategy together to build a digital presence that
              actually means something.
            </p>

            <MagneticButton to="/about" className="sx-btn sx-btn-secondary">
              Get to know us
              <ArrowUpRight size={16} />
            </MagneticButton>
          </motion.div>

          <div className="sx-why-right">
            {reasons.map(({ icon: Icon, title, description }, index) => (
              <motion.div
                className="sx-reason"
                key={title}
                initial={reduceMotion ? false : { opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.1,
                  ease: easeCurve,
                }}
              >
                <div className="sx-reason-icon">
                  <Icon size={20} strokeWidth={1.7} />
                </div>

                <div>
                  <span className="sx-reason-index">
                    0{index + 1} / THE SLAYX WAY
                  </span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="sx-section sx-home-cta">
        <div className="container">
          <motion.div
            className="sx-home-cta-inner"
            initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: easeCurve }}
          >
            <div className="sx-cta-glow" aria-hidden="true" />

            <div className="sx-home-cta-content">
              <span className="sx-eyebrow">THE NEXT MOVE IS YOURS.</span>

              <h2>
                Ready to{" "}
                <span className="sx-gradient-text">SLAY digitally?</span>
              </h2>

              <p>
                Tell us what you&apos;re building. Let&apos;s turn it into
                something worth talking about.
              </p>

              <MagneticButton to="/contact">
                Let&apos;s Build Something
                <ArrowUpRight size={17} />
              </MagneticButton>
            </div>

            <motion.div
              className="sx-cta-decoration"
              animate={
                reduceMotion ? {} : { opacity: [0.5, 0.95, 0.5], y: [0, -6, 0] }
              }
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              aria-hidden="true"
            >
              SX.
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}