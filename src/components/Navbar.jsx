import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { navItems } from "../data/portfolio";
import utechLogo from "../assets/utech-logo-removebg.png";
import { LINKEDIN_URL } from "../pages/Hero";
import "./Navbar.css";

const MOBILE_QUERY = "(max-width: 900px)";

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg className="navbar__arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M5 12h12M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function isItemActive(item, isHome, activeSection, pathname) {
  if (item.sectionId) {
    return isHome && activeSection === item.sectionId;
  }

  return pathname === "/committee";
}

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const routeKey = `${location.pathname}${location.hash}`;
  // Menu stays open only for the route it was opened on, so navigation closes it.
  const [menuRoute, setMenuRoute] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [menuOrigin, setMenuOrigin] = useState({ x: 0, y: 0 });
  const open = isMobile && menuRoute === routeKey;
  const isHome = location.pathname === "/";
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const menuRef = useRef(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    const media = window.matchMedia(MOBILE_QUERY);

    function syncMobile() {
      setIsMobile(media.matches);
      if (!media.matches) {
        setMenuRoute(null);
      }
    }

    syncMobile();
    media.addEventListener("change", syncMobile);
    return () => media.removeEventListener("change", syncMobile);
  }, []);

  useEffect(() => {
    if (!isHome) {
      return undefined;
    }

    const sectionIds = navItems.map((item) => item.sectionId).filter(Boolean);

    const updateActiveSection = () => {
      const offset = 96;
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

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [isHome, location.hash]);

  useEffect(() => {
    if (!open || !isMobile) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      menuRef.current?.querySelector("a")?.focus();
    }, 200);

    function onKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuRoute(null);
        return;
      }

      if (event.key !== "Tab" || !headerRef.current || !menuRef.current) {
        return;
      }

      const headerControls = [
        ...headerRef.current.querySelectorAll(
          ".navbar__logo, .navbar__linkedin, .navbar__toggle",
        ),
      ];
      const menuControls = [...menuRef.current.querySelectorAll("a")];
      const focusable = [...headerControls, ...menuControls];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, isMobile]);

  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      return;
    }

    if (wasOpen.current && isMobile) {
      toggleRef.current?.focus();
    }

    wasOpen.current = false;
  }, [open, isMobile]);

  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  function handleLogoClick(event) {
    setMenuRoute(null);

    if (isHome) {
      event.preventDefault();
      if (location.hash) {
        navigate("/", { replace: true });
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function handleToggle() {
    if (!open && toggleRef.current) {
      const rect = toggleRef.current.getBoundingClientRect();
      // Panel starts 72px below the viewport top, so shift the circle origin up by the header height.
      setMenuOrigin({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2 - 72,
      });
      setMenuRoute(routeKey);
      return;
    }

    setMenuRoute(null);
  }

  function closeMenu() {
    setMenuRoute(null);
  }

  const menuStyle = {
    "--menu-x": `${menuOrigin.x}px`,
    "--menu-y": `${menuOrigin.y}px`,
  };

  return (
    <header className="navbar" ref={headerRef}>
      <div className="navbar__inner">
        <Link to="/" className="navbar__logo" onClick={handleLogoClick}>
          <img src={utechLogo} alt="University of Technology, Jamaica" />
        </Link>

        <button
          ref={toggleRef}
          type="button"
          className={`navbar__toggle${open ? " navbar__toggle--open" : ""}`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={handleToggle}
        >
          <span className="navbar__toggle-bars" aria-hidden="true">
            <span className="navbar__toggle-bar" />
            <span className="navbar__toggle-bar" />
            <span className="navbar__toggle-bar" />
          </span>
          <span className="navbar__toggle-label">{open ? "Close menu" : "Open menu"}</span>
        </button>

        <nav
          id="mobile-menu"
          ref={menuRef}
          className={`navbar__nav${open ? " navbar__nav--open" : ""}`}
          aria-label="Primary"
          style={menuStyle}
          inert={isMobile && !open ? true : undefined}
        >
          <ul className="navbar__list">
            {navItems.map((item, index) => {
              const isActive = isItemActive(
                item,
                isHome,
                activeSection,
                location.pathname,
              );

              return (
                <li
                  key={item.to}
                  className="navbar__item"
                  style={{ "--i": index }}
                >
                  <Link
                    to={item.to}
                    className={`navbar__link${isActive ? " navbar__link--active" : ""}`}
                    aria-current={isActive ? "page" : undefined}
                    onClick={closeMenu}
                  >
                    <span className="navbar__index" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="navbar__link-label">{item.label}</span>
                    <ArrowIcon />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div
            className="navbar__menu-footer"
            style={{ "--i": navItems.length }}
          >
            <a
              className="navbar__menu-cta"
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
            >
              <LinkedInIcon />
              Connect on LinkedIn
            </a>
            <p className="navbar__menu-note">
              Haley Carnagie · University of Technology, Jamaica
            </p>
          </div>
        </nav>

        <a
          className="navbar__linkedin"
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Haley's LinkedIn profile"
        >
          <LinkedInIcon />
        </a>
      </div>
    </header>
  );
}
