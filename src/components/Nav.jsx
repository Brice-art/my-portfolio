import { NavLink } from "react-router-dom";

const LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
];

export default function Nav() {
  const linkClass = ({ isActive }) =>
    `whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-medium no-underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none sm:px-4 sm:py-2 sm:text-sm ${
      isActive ? "bg-paper/10 text-paper" : "text-muted hover:bg-paper/5 hover:text-paper"
    }`;

  const ctaClass =
    "ml-1 whitespace-nowrap rounded-full bg-accent px-2.5 py-1.5 text-xs font-semibold text-ink no-underline transition-colors hover:bg-[#f8c88f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none sm:ml-2 sm:px-4 sm:py-2 sm:text-sm";

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-ink/60 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-center">
        <nav
          aria-label="Main navigation"
          className="flex max-w-full items-center gap-0.5 overflow-x-auto rounded-full border border-line/60 bg-surface/40 p-1 backdrop-blur-sm [scrollbar-width:none] sm:gap-1 [&::-webkit-scrollbar]:hidden"
        >
          {LINKS.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end} className={linkClass}>
              {label}
            </NavLink>
          ))}
          <NavLink to="/hire" className={ctaClass}>
            Hire me
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
