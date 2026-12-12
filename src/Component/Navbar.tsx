
import React, { useEffect, useRef, useState } from "react";
import { useLanguage } from "./LanguageContext.tsx";

const navigateTo = (path: string) => {
  if (
    window.location.pathname +
      window.location.search +
      window.location.hash !== path
  ) {
    window.history.pushState({}, "", path);
  }

  window.dispatchEvent(new PopStateEvent("popstate"));
};

const Navbar: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();

  const [menuOpen, setMenuOpen] = useState(false);
  const pendingScroll = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (pendingScroll.current !== null) {
        window.cancelAnimationFrame(pendingScroll.current);
      }
    };
  }, []);

  const handleNavigation = (
    event: React.MouseEvent<HTMLAnchorElement>,
    path: string
  ) => {
    event.preventDefault();
    setMenuOpen(false);

    if (pendingScroll.current !== null) {
      window.cancelAnimationFrame(pendingScroll.current);
      pendingScroll.current = null;
    }

    const hashIndex = path.indexOf("#");
    const hash =
      hashIndex !== -1 ? path.slice(hashIndex + 1) : "";

    navigateTo(path);

    if (!hash) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const startedAt = performance.now();

    const scrollWhenReady = () => {
      const element = document.getElementById(
        decodeURIComponent(hash)
      );

      if (element) {
        const navbar =
          document.querySelector<HTMLElement>(".navbar");

        const offset = navbar
          ? navbar.getBoundingClientRect().height + 12
          : 12;

        const top = Math.max(
          0,
          element.getBoundingClientRect().top +
            window.scrollY -
            offset
        );

        window.scrollTo({ top, behavior: "smooth" });

        pendingScroll.current = null;
      } else if (performance.now() - startedAt < 2500) {
        pendingScroll.current =
          window.requestAnimationFrame(scrollWhenReady);
      } else {
        pendingScroll.current = null;
      }
    };

    pendingScroll.current =
      window.requestAnimationFrame(scrollWhenReady);
  };

  return (
    <>
      <style>{`
        .ssf-navbar-controls {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
        }

        .ssf-language-switch {
          display: inline-flex;
          align-items: center;
          gap: 3px;
          padding: 3px;
          background: #f7f5ed;
          border: 1px solid #b89a5a;
          border-radius: 30px;
          flex-shrink: 0;
        }

        .ssf-language-switch button {
          border: none;
          background: transparent;
          color: #173f2a;
          font-family: inherit;
          font-size: 12px;
          font-weight: 600;
          padding: 7px 10px;
          border-radius: 25px;
          cursor: pointer;
          white-space: nowrap;
          transition: background 0.2s ease,
                      color 0.2s ease;
        }

        .ssf-language-switch button.active {
          background: #173f2a;
          color: #ffffff;
        }

        .ssf-language-switch button:not(.active):hover {
          background: #e9e4d5;
        }

        .ssf-language-switch button:focus-visible {
          outline: 2px solid #b89a5a;
          outline-offset: 3px;
        }

        .mobile-menu-button {
          display: none;
          border: none;
          background: transparent;
          color: inherit;
          font-size: 30px;
          cursor: pointer;
          padding: 8px 12px;
          line-height: 1;
          z-index: 1001;
        }

        .mobile-menu-button:focus-visible {
          outline: 2px solid #b89a5a;
          outline-offset: 4px;
        }

        @media (max-width: 1100px) {
          .mobile-menu-button {
            display: block;
          }

          .navbar-container {
            position: relative;
          }

          .navbar-links:not(.mobile-open) {
            display: none !important;
          }

          .navbar-links.mobile-open {
            display: flex !important;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            width: 100%;
            flex-direction: column;
            align-items: stretch;
            gap: 0;
            padding: 12px 20px 20px;
            background: #ffffff;
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.12);
            z-index: 1000;
            box-sizing: border-box;
            max-height: 75vh;
            overflow-y: auto;
          }

          .navbar-links.mobile-open a {
            display: block;
            width: 100%;
            padding: 14px 10px;
            text-align: left;
            border-bottom: 1px solid rgba(23, 63, 42, 0.10);
            box-sizing: border-box;
          }
        }

        @media (max-width: 480px) {
          .ssf-navbar-controls {
            gap: 3px;
          }

          .ssf-language-switch {
            padding: 2px;
            gap: 1px;
          }

          .ssf-language-switch button {
            font-size: 11px;
            padding: 6px 7px;
          }

          .mobile-menu-button {
            font-size: 25px;
            padding: 6px;
          }

          .navbar-logo {
            min-width: 0;
          }

          .navbar-logo-text {
            min-width: 0;
          }
        }
      `}</style>

      <nav
        className="navbar"
        aria-label={t("Main navigation", "मुख्य नेविगेशन")}
      >
        <div className="navbar-container">

          {/* LOGO */}
          <a
            href="/"
            className="navbar-logo"
            onClick={(event) =>
              handleNavigation(event, "/")
            }
          >
            <img
              src="/ssf-logo.png"
              alt="Science & Spirituality Foundation"
              className="navbar-logo-image"
            />

            <div className="navbar-logo-text">
              <span className="logo-main">
                Science & Spirituality
              </span>

              <span className="logo-sub">
                Foundation
              </span>
            </div>
          </a>

          {/* NAVIGATION LINKS */}
          <div
            id="ssf-navbar-links"
            className={`navbar-links ${
              menuOpen ? "mobile-open" : ""
            }`}
          >
            <a
              href="/"
              onClick={(event) =>
                handleNavigation(event, "/")
              }
            >
              {t("Home", "मुखपृष्ठ")}
            </a>

            <a
              href="/#about"
              onClick={(event) =>
                handleNavigation(event, "/#about")
              }
            >
              {t("About", "हमारे बारे में")}
            </a>

            <a
              href="/#services"
              onClick={(event) =>
                handleNavigation(event, "/#services")
              }
            >
              {t("Services", "सेवाएँ")}
            </a>

            <a
              href="/photogallery"
              onClick={(event) =>
                handleNavigation(event, "/photogallery")
              }
            >
              {t("Photo Gallery", "चित्र दीर्घा")}
            </a>

            <a
              href="/#testimonials"
              onClick={(event) =>
                handleNavigation(event, "/#testimonials")
              }
            >
              {t("Testimonials", "अनुभव एवं प्रतिक्रियाएँ")}
            </a>

            <a
              href="/#booking"
              onClick={(event) =>
                handleNavigation(event, "/#booking")
              }
            >
              {t("Book a Session", "सत्र बुक करें")}
            </a>

            <a
              href="/#contact"
              onClick={(event) =>
                handleNavigation(event, "/#contact")
              }
            >
              {t("Contact", "संपर्क करें")}
            </a>
          </div>

          {/* LANGUAGE AND MOBILE CONTROLS */}
          <div className="ssf-navbar-controls">

            {/* LANGUAGE SWITCH */}
            <div
              className="ssf-language-switch"
              role="group"
              aria-label={t("Select language", "भाषा चुनें")}
            >
              <button
                type="button"
                lang="en"
                className={language === "en" ? "active" : ""}
                aria-pressed={language === "en"}
                aria-label="English"
                onClick={() => setLanguage("en")}
              >
                EN
              </button>

              <button
                type="button"
                lang="hi"
                className={language === "hi" ? "active" : ""}
                aria-pressed={language === "hi"}
                aria-label="हिन्दी"
                onClick={() => setLanguage("hi")}
              >
                हिन्दी
              </button>
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              className="mobile-menu-button"
              type="button"
              aria-label={
                menuOpen
                  ? t("Close menu", "मेनू बंद करें")
                  : t("Open menu", "मेनू खोलें")
              }
              aria-expanded={menuOpen}
              aria-controls="ssf-navbar-links"
              onClick={() =>
                setMenuOpen((previous) => !previous)
              }
            >
              {menuOpen ? "×" : "☰"}
            </button>

          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
