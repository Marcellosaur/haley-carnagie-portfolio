import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { student } from "../data/portfolio";
import Navbar from "./Navbar";

export default function Layout() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    if (!isHome) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return undefined;
    }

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

    return undefined;
  }, [isHome, location.hash, location.key]);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-3 focus:py-2"
      >
        Skip to content
      </a>

      <Navbar />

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
