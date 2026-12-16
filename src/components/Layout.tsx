import { Link, NavLink, Outlet } from "react-router-dom";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/lessons", label: "Lessons", end: false },
  { to: "/master", label: "The Master", end: false },
  { to: "/history", label: "History", end: false },
  { to: "/books", label: "Books", end: false },
  { to: "/photos", label: "Photos", end: false },
  { to: "/donations", label: "IOA Donations", end: false },
];

const logoUrl = `${import.meta.env.BASE_URL}images/logo.png`;

export default function Layout() {
  return (
    <div className="site">
      <header className="site-header">
        <Link to="/" className="logo">
          <img src={logoUrl} alt="" className="logo-img" />
          <span className="logo-text">
            Fencing <span>Master</span>
          </span>
        </Link>
        <nav className="nav">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) => (isActive ? "active" : undefined)}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="site-footer">
        <span className="footer-brand">
          <img src={logoUrl} alt="" className="footer-logo" />
          © Fencing Master. All rights reserved.
        </span>
        <span className="footer-links">
          <a
            href="https://www.instagram.com/vtmfencingclub/"
            target="_blank"
            rel="noreferrer"
            className="footer-insta"
            aria-label="Instagram"
            title="Instagram"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <Link to="/lessons">Contact &amp; locations</Link>
        </span>
      </footer>
    </div>
  );
}
