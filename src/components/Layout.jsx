import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { navItems, student } from "../data/portfolio";
import utechLogo from "../assets/utech-logo-removebg.png";

function linkClass(isActive) {
  return [
    "rounded-md px-3 py-2 text-sm font-semibold no-underline transition",
    isActive
      ? "bg-white text-navy"
      : "text-white/90 hover:bg-white/10 hover:text-white",
  ].join(" ");
}

export default function Layout() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";

  useEffect(() => {
    if (!isHome) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return undefined;
    }

    const sectionIds = navItems
      .map((item) => item.sectionId)
      .filter(Boolean);

    const updateActiveSection = () => {
      const offset = 120;
      let current = "";

      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top - offset <= 0) {
          current = id;
        }
      }

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) {
        current = sectionIds[sectionIds.length - 1] ?? current;
      }

      setActiveSection(current);
    };

    const hashId = location.hash.replace("#", "");
    if (hashId) {
      requestAnimationFrame(() => {
        document.getElementById(hashId)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
    } else if (location.key !== "default") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [isHome, location.hash, location.key]);

  function handleLogoClick(event) {
    setOpen(false);

    if (isHome) {
      event.preventDefault();
      if (location.hash) {
        navigate("/", { replace: true });
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-3 focus:py-2"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-50 bg-navy text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
          <NavLink
            to="/"
            end
            className="inline-flex items-center no-underline"
            onClick={handleLogoClick}
          >
            <img
              src={utechLogo}
              alt="University of Technology, Jamaica"
              className="h-16 w-auto"
            />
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
            className={`${open ? "flex" : "hidden"} absolute left-0 right-0 top-full z-40 flex-col gap-1 bg-navy px-4 py-3 lg:static lg:flex lg:flex-row lg:flex-wrap lg:items-center lg:justify-end lg:bg-transparent lg:p-0`}
          >
            {navItems.map((item) => {
              const isActive = item.sectionId
                ? isHome && activeSection === item.sectionId
                : location.pathname === "/committee";

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={linkClass(isActive)}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <main
        id="main"
        className={
          isHome || location.pathname === "/committee"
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
