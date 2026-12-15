import { useEffect, useState } from "react";
import { Menu, Wallet, X } from "lucide-react";
import { createPortal } from "react-dom";

import logo from "../../assets/logos/aetheris-logo.png";

/* ================= NAVIGATION LINKS ================= */

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Use Cases", href: "#use-cases" },
  { label: "Staking", href: "#staking" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Tokenomics", href: "#tokenomics" },
  { label: "FAQ", href: "#faq" },
];

/* ================= GOLD BUTTON ================= */

const GOLD_BUTTON = `
  font-bold
  text-black
  bg-gradient-to-b
  from-[#FFE98A]
  via-[#f3bf47]
  to-[#B8860B]
  rounded-lg
  border
  border-[#f3bf47]
  transition-all
  duration-300
  hover:-translate-y-0.5
  hover:shadow-[0_0_18px_rgba(255,215,0,0.3)]
  active:scale-95
`;

export default function Navbar({ onConnectWallet, onLogin, onSignUp, isConnected = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Home");

  /* ================= MOBILE MENU CONTROL ================= */

  useEffect(() => {
    if (!menuOpen) return;

    const prevOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);
    window.addEventListener("resize", handleResize);

    return () => {
      document.body.style.overflow = prevOverflow;

      window.removeEventListener("keydown", handleEscape);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen]);

  /* ================= ACTIVE NAVIGATION ================= */

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;

      if (window.scrollY < 50) {
        setActive("Home");
        return;
      }

      for (let i = navLinks.length - 1; i >= 0; i--) {
        const section = document.querySelector(navLinks[i].href);

        if (section) {
          const sectionTop =
            section.getBoundingClientRect().top + window.scrollY;

          if (sectionTop <= scrollPosition) {
            setActive(navLinks[i].label);
            break;
          }
        }
      }
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /* ================= SMOOTH SCROLL ================= */

  const handleNavClick = (e, label, href) => {
    e.preventDefault();

    setActive(label);
    setMenuOpen(false);

    const target = document.querySelector(href);

    requestAnimationFrame(() => {
      if (href === "#home") {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });

        window.history.pushState(null, "", href);
        return;
      }

      if (target) {
        const navbarHeight =
          document.getElementById("aetheris-navbar")
            ?.offsetHeight || 85;

        const top =
          target.getBoundingClientRect().top +
          window.scrollY -
          navbarHeight;

        window.scrollTo({
          top,
          behavior: "smooth",
        });

        window.history.pushState(null, "", href);
      }
    });
  };

  return (
    <>
      {/* ================= MAIN NAVBAR ================= */}

      <header
        id="aetheris-navbar"
        className="z-50 sticky top-0 w-full bg-[linear-gradient(135deg,#050812_0%,#0C1525_50%,#122236_100%)] backdrop-blur-md"
      >
        <nav
          className="flex items-center justify-between gap-2 mx-auto px-3.5 w-full max-w-[1800px] h-[72px] sm:px-6 h-[85px] lg:px-5 xl:px-[4%] 2xl:px-[5%]"
        >
          {/* ================= LOGO ================= */}

          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "Home", "#home")}
            aria-label="Aetheris DeFi Home"
            className="flex items-center min-w-0 h-[52px] w-[150px] min-[400px]:w-[165px] shrink sm:h-[68px] w-[190px] lg:w-[150px] xl:w-[180px] 2xl:w-[205px]"
          >
            <img
              src={logo}
              alt="Aetheris DeFi"
              className="object-contain object-left h-full w-full"
            />
          </a>

          {/* ================= DESKTOP NAVIGATION ================= */}

          <ul
            className="hidden items-center justify-center gap-3 lg:flex xl:gap-6 2xl:gap-8"
          >
            {navLinks.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  onClick={(e) =>
                    handleNavClick(e, label, href)
                  }
                  aria-current={
                    active === label ? "location" : undefined
                  }
                  className={`
                    relative whitespace-nowrap py-3
                    text-[13px] font-medium
                    transition-colors duration-300
                    hover:text-[#f3bf47]
                    xl:text-[14px]
                    2xl:text-[15px]

                    ${
                      active === label
                        ? "text-[#f5d477]"
                        : "text-white"
                    }
                  `}
                >
                  {label}

                  {active === label && (
                    <span
                      className="absolute left-1/2 h-[2px] w-[65%] bg-[#f5c542] rounded-full -bottom-1 -translate-x-1/2"
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          {/* ================= DESKTOP BUTTONS ================= */}

          {/* Hidden completely on mobile and tablet */}

          <div
            className="hidden items-center gap-1.5 shrink-0 lg:flex xl:gap-3"
          >
            {/* LOGIN BUTTON */}

            {!isConnected && (
              <button
                type="button"
                onClick={onLogin}
                className={`
                  inline-flex items-center justify-center
                  px-3 h-10 whitespace-nowrap cursor-pointer
                  text-sm xl:px-5
                  ${GOLD_BUTTON}
                `}
              >
                Login
              </button>
            )}

            {/* SIGN UP BUTTON */}

            {!isConnected && (
              <button
                type="button"
                onClick={onSignUp}
                className={`
                  inline-flex items-center justify-center
                  px-3 h-10 whitespace-nowrap cursor-pointer
                  text-sm xl:px-5
                  ${GOLD_BUTTON}
                `}
              >
                Sign Up
              </button>
            )}

            {/* CONNECT WALLET / DASHBOARD BUTTON */}

            <button
              type="button"
              onClick={onConnectWallet}
              className={`
                group inline-flex
                items-center justify-center
                gap-2 px-3 h-10 cursor-pointer
                whitespace-nowrap
                text-xs xl:text-sm xl:px-5
                ${GOLD_BUTTON}
              `}
            >
              <Wallet
                size={18}
                className="transition-transform duration-300 shrink-0 group-hover:scale-110"
              />

              <span>{isConnected ? "Open Dashboard" : "Connect Wallet"}</span>
            </button>
          </div>

          {/* ================= MOBILE MENU BUTTON ================= */}

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="flex items-center justify-center h-10 w-10 text-[#f3bf47] bg-white/5 rounded-lg border-[#f3bf47]/50 transition-all duration-300 shrink-0 backdrop-blur-md border hover:bg-[#f3bf47]/10 active:scale-95 lg:hidden"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </nav>

        {/* ================= GOLD BOTTOM BORDER ================= */}

        <div
          className="h-px w-full bg-gradient-to-r from-[#785414] via-[#f5c542] to-[#785414]"
        />
      </header>

      {/* ================= MOBILE SIDEBAR PORTAL ================= */}

      {typeof document !== "undefined" &&
        createPortal(
          <div className="lg:hidden">
            {/* ================= BACKDROP ================= */}

            <div
              aria-hidden="true"
              onClick={() => setMenuOpen(false)}
              className={`
                fixed inset-0 z-[9998]
                bg-black/20
                transition-all duration-300

                ${
                  menuOpen
                    ? "opacity-100 visible"
                    : "opacity-0 invisible pointer-events-none"
                }
              `}
            />

            {/* ================= TRANSPARENT LEFT SIDEBAR ================= */}

            <aside
              id="mobile-navigation"
              aria-label="Mobile navigation"
              aria-hidden={!menuOpen}
              className={`
                fixed top-0 left-0 z-[9999]

                h-[100dvh]
                w-[82%]
                max-w-[320px]
                sm:max-w-[350px]

                flex flex-col
                overflow-hidden

                bg-[#0C1525]/40
                backdrop-blur-xl

                border-r border-[#f3bf47]/30

                shadow-[10px_0_40px_rgba(0,0,0,0.25)]

                transition-all
                duration-300
                ease-in-out
                motion-reduce:transition-none

                ${
                  menuOpen
                    ? "translate-x-0 visible"
                    : "-translate-x-full invisible pointer-events-none"
                }
              `}
            >
              {/* ================= SIDEBAR HEADER ================= */}

              <div
                className="flex items-center justify-between gap-3 px-5 py-4 border-b border-[#f3bf47]/20 shrink-0"
              >
                <a
                  href="#home"
                  onClick={(e) =>
                    handleNavClick(e, "Home", "#home")
                  }
                  className="w-[155px] h-[50px] min-w-0"
                >
                  <img
                    src={logo}
                    alt="Aetheris DeFi"
                    className="object-contain object-left w-full h-full"
                  />
                </a>

                {/* CLOSE BUTTON */}

                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation"
                  className="flex items-center justify-center w-9 h-9 text-[#f3bf47] bg-white/5 rounded-lg border-[#f3bf47]/30 transition-all duration-300 shrink-0 border hover:bg-[#f3bf47]/10 active:scale-95"
                >
                  <X size={22} />
                </button>
              </div>

              {/* ================= MOBILE NAVIGATION LINKS ================= */}

              <nav
                aria-label="Mobile menu links"
                className="overflow-y-auto overscroll-contain flex-1 min-h-0"
              >
                <ul className="flex flex-col gap-2 px-4 py-5">
                  {navLinks.map(({ label, href }) => {
                    const isCurrent = active === label;

                    return (
                      <li key={label}>
                        <a
                          href={href}
                          onClick={(e) =>
                            handleNavClick(e, label, href)
                          }
                          aria-current={
                            isCurrent ? "location" : undefined
                          }
                          className={`
                            relative flex items-center
                            justify-between
                            px-4 py-3.5
                            rounded-lg
                            text-[15px] font-medium
                            transition-all duration-300

                            ${
                              isCurrent
                                ? `
                                  text-[#f5d477]
                                  bg-[#f3bf47]/10
                                  border border-[#f3bf47]/25
                                `
                                : `
                                  text-white
                                  border border-transparent
                                  hover:bg-white/5
                                  hover:text-[#f3bf47]
                                `
                            }
                          `}
                        >
                          {/* ACTIVE LEFT INDICATOR */}

                          {isCurrent && (
                            <span
                              className="absolute left-0 top-1/2 w-[3px] h-[22px] bg-[#f5c542] rounded-full -translate-y-1/2"
                            />
                          )}

                          <span>{label}</span>

                          {/* ACTIVE DOT */}

                          {isCurrent && (
                            <span
                              className="w-1.5 h-1.5 bg-[#f5c542] rounded-full shadow-[0_0_8px_#f5c542]"
                            />
                          )}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              {/* ================= MOBILE ACTION BUTTONS ================= */}

              {/* These buttons appear only inside the mobile sidebar */}

              <div
                className="flex flex-col gap-3 px-5 pt-5 pb-[max(20px,env(safe-area-inset-bottom))] bg-white/[0.02] border-t border-[#f3bf47]/20 shrink-0"
              >
                {!isConnected && (
                  <div className="grid grid-cols-2 gap-3">
                    {/* MOBILE LOGIN */}

                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onLogin?.();
                      }}
                      className={`
                        flex items-center justify-center
                        h-11 text-sm cursor-pointer
                        ${GOLD_BUTTON}
                      `}
                    >
                      Login
                    </button>

                    {/* MOBILE SIGN UP */}

                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onSignUp?.();
                      }}
                      className={`
                        flex items-center justify-center
                        h-11 text-sm cursor-pointer
                        ${GOLD_BUTTON}
                      `}
                    >
                      Sign Up
                    </button>
                  </div>
                )}

                {/* MOBILE CONNECT WALLET / DASHBOARD */}

                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onConnectWallet?.();
                  }}
                  className={`
                    flex items-center justify-center
                    gap-2 w-full h-11 cursor-pointer
                    text-sm
                    ${GOLD_BUTTON}
                  `}
                >
                  <Wallet size={18} />
                  <span>{isConnected ? "Open Dashboard" : "Connect Wallet"}</span>
                </button>
              </div>
            </aside>
          </div>,
          document.body
        )}
    </>
  );
}