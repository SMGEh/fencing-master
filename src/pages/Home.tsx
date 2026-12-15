import { Link } from "react-router-dom";

const highlights = [
  { title: "For every age", text: "Kids, teens and adults, from first lesson to first tournament." },
  { title: "Small groups", text: "Every fencer gets real coaching time, every class." },
  { title: "Expert coaching", text: "Patient, clear teaching from an experienced master." },
];

export default function Home() {
  return (
    <section className="sec hero">
      <div className="in">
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
            <img src={`${import.meta.env.BASE_URL}images/logo.png`} alt="" />
          </Link>
        </div>
        <div className="row hero-buttons">
          <Link to="/master" className="btn btn-primary">See the Master</Link>
          <Link to="/lessons#clubs" className="btn btn-outline">Find a Club</Link>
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
