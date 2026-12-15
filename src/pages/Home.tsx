import { useEffect, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { yearsTeaching } from "../data/masterData";

const highlights = [
  { title: "For every age", text: "Kids, teens and adults, from first lesson to first tournament." },
  { title: "Small groups", text: "Every fencer gets real coaching time, every class." },
  { title: "Expert coaching", text: "Patient, clear teaching from an experienced master." },
];

/** How long each slide stays up, in milliseconds. */
const SLIDE_MS = 7000;
const SLIDE_COUNT = 3;
const img = (path: string) => `${import.meta.env.BASE_URL}images/${path}`;

export default function Home() {
  const [index, setIndex] = useState(0);
  // Visitors whose device asks for reduced motion start with the slideshow paused.
  const [paused, setPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [hovered, setHovered] = useState(false);

  // Restarts whenever the slide changes, so a slide picked by hand gets its full time too.
  useEffect(() => {
    if (paused || hovered) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % SLIDE_COUNT), SLIDE_MS);
    return () => clearTimeout(t);
  }, [index, paused, hovered]);

  const step = (dir: 1 | -1) => setIndex((i) => (i + dir + SLIDE_COUNT) % SLIDE_COUNT);
  const slideProps = (i: number) => ({
    className: i === index ? "hero-slide active" : "hero-slide",
    "aria-hidden": i !== index,
  });
  const bg = (path: string, position: string) =>
    ({ backgroundImage: `url(${img(path)})`, backgroundPosition: position }) as CSSProperties;

  return (
    <section className="sec hero">
      <div className="in">
        <div
          className="hero-slides"
          aria-roledescription="carousel"
          aria-label="Welcome"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={() => setHovered(false)}
        >
          {/* 1. Welcome */}
          <div {...slideProps(0)}>
            <div className="hero-top">
              <div>
                <p className="eyebrow">Recreational fencing for ages 7 to adult</p>
                <h1 className="hero-title">
                  Pick up a blade.
                  <br />
                  <span>Move like a fencer.</span>
                </h1>
                <p className="hero-lead">
                  Fencing is part chess, part sprint. Our small classes teach footwork, control and
                  tactics in a friendly, safe setting. No experience needed.
                </p>
              </div>
              <Link to="/lessons" className="hero-logo" aria-label="Vancouver Theatrical & Modern Fencing Club: see lessons">
                <img src={img("logo.png")} alt="" />
              </Link>
            </div>
          </div>

          {/* 2. The master */}
          <div {...slideProps(1)}>
            <div className="hero-photo-slide" style={bg("master/handshake.jpg", "60% 30%")}>
              <p className="eyebrow">The Master</p>
              <h2 className="hero-slide-title">Learn from Maître Bac Tau</h2>
              <p className="hero-slide-text">
                {yearsTeaching} years of teaching, from first lessons to coaching Finland's national team at the
                1972 Munich Olympics.
              </p>
              <Link to="/master" className="btn btn-primary">See the Master</Link>
            </div>
          </div>

          {/* 3. Clubs */}
          <div {...slideProps(2)}>
            <div className="hero-photo-slide" style={bg("photos/sfu/sfu_banner3.jpg", "center 45%")}>
              <p className="eyebrow">Clubs</p>
              <h2 className="hero-slide-title">Find a club near you</h2>
              <p className="hero-slide-text">
                Classes in Vancouver, Burnaby and West Vancouver. See the weekly schedule and pick the club
                that suits you.
              </p>
              <Link to="/lessons#clubs" className="btn btn-primary">Find a Club</Link>
            </div>
          </div>
        </div>

        <div className="hero-controls">
          <button type="button" aria-label="Previous slide" onClick={() => step(-1)}>←</button>
          {Array.from({ length: SLIDE_COUNT }, (_, i) => (
            <button
              key={i}
              type="button"
              className={i === index ? "hero-dot active" : "hero-dot"}
              aria-label={`Show slide ${i + 1}`}
              aria-current={i === index}
              onClick={() => setIndex(i)}
            />
          ))}
          <button type="button" aria-label="Next slide" onClick={() => step(1)}>→</button>
          <button type="button" className="hero-pause" onClick={() => setPaused(!paused)}>
            {paused ? "Play" : "Pause"}
          </button>
        </div>

        <div className="grid highlights">
          {highlights.map((h) => (
            <div key={h.title}>
              <p className="highlight-title">{h.title}</p>
              <p className="muted">{h.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
