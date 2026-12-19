import { useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { navItems, student } from "../data/portfolio";

function linkClass({ isActive }) {
  return [
    "rounded-md px-3 py-2 text-sm font-semibold no-underline transition",
    isActive
      ? "bg-white text-navy"
      : "text-white/90 hover:bg-white/10 hover:text-white",
  ].join(" ");
}

export default function Layout() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-3 focus:py-2"
      >
        Skip to content
      </a>

      <header className="relative bg-navy text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
          <NavLink to="/" end className="text-white no-underline" onClick={() => setOpen(false)}>
            <p className="font-serif text-lg leading-tight">{student.name}</p>
            <p className="text-sm text-white/80">
              {student.id} · {student.course}
            </p>
          </NavLink>

          <button
            type="button"
            className="rounded-md border border-white/40 px-3 py-2 text-sm font-semibold lg:hidden"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close menu" : "Menu"}
          </button>

          <nav
            id="site-nav"
            aria-label="Portfolio sections"
            className={`${open ? "flex" : "hidden"} absolute left-0 right-0 top-[4.75rem] z-40 flex-col gap-1 bg-navy px-4 py-3 lg:static lg:flex lg:flex-row lg:flex-wrap lg:items-center lg:justify-end lg:bg-transparent lg:p-0`}
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={linkClass}
                onClick={() => setOpen(false)}
                end={item.to === "/"}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main
        id="main"
        className={
          isHome
            ? "flex min-h-0 w-full flex-1 flex-col"
            : "mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:py-10"
        }
      >
        <Outlet />
      </main>

      <footer className="border-t border-line bg-card">
        <div className="mx-auto max-w-6xl px-4 py-6 text-sm leading-relaxed text-ink">
          <p className="font-semibold">{student.name}</p>
          <p>
            {student.id} · {student.course}
          </p>
          <p>{student.university}</p>
        </div>
      </footer>
    </div>
  );
}
