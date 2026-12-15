import { Link, NavLink, Outlet } from "react-router-dom";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/lessons", label: "Lessons", end: false },
  { to: "/master", label: "The Master", end: false },
  { to: "/history", label: "History", end: false },
  { to: "/books", label: "Books", end: false },
  { to: "/photos", label: "Photos", end: false },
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
        <Link to="/lessons">Contact &amp; locations</Link>
      </footer>
    </div>
  );
}
