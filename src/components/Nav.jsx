import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

const LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const linkClass = ({ isActive }) =>
    `nav-link rounded-full px-4 py-2 ${isActive ? "nav-link-active bg-paper/10" : "hover:bg-paper/5"}`;

  const ctaClass =
    "rounded-full bg-accent px-4 py-2 text-sm font-semibold text-ink no-underline transition-colors hover:bg-[#f8c88f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none";

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-ink/60 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-center">
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 rounded-full border border-line/60 bg-surface/40 p-1 backdrop-blur-sm md:flex"
        >
          {LINKS.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end} className={linkClass}>
              {label}
            </NavLink>
          ))}
          <NavLink to="/hire" className={`${ctaClass} ml-2`}>
            Hire me
          </NavLink>
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line text-paper md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open ? (
        <nav aria-label="Mobile navigation" className="border-t border-line bg-ink/80 backdrop-blur-md md:hidden">
          <div className="container-page flex flex-col items-center py-3">
            {LINKS.map(({ to, label, end }) => (
              <NavLink key={to} to={to} end={end} className={({ isActive }) => `nav-link py-3 text-center ${isActive ? "nav-link-active" : ""}`}>
                {label}
              </NavLink>
            ))}
            <NavLink to="/hire" className={`${ctaClass} mt-2 text-center`}>
              Hire me
            </NavLink>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
