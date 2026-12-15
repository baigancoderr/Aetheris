
import React from "react";
import logo from "../../assets/logos/aetheris-logo.png";
import {
  ArrowUp,
  ArrowUpRight,
  Send,
  ShieldAlert,
} from "lucide-react";

/* =========================================
   SOCIAL ICONS
========================================= */

function FacebookIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  );
}

function YouTubeIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function TwitterIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

/* =========================================
   FOOTER DATA
========================================= */

const SOCIAL_LINKS = [
  {
    name: "Telegram",
    href: "https://t.me",
    Icon: Send,
  },
  {
    name: "Facebook",
    href: "https://facebook.com",
    Icon: FacebookIcon,
  },
  {
    name: "YouTube",
    href: "https://youtube.com",
    Icon: YouTubeIcon,
  },
  {
    name: "Twitter",
    href: "https://x.com",
    Icon: TwitterIcon,
  },
];

const NAVIGATION_LINKS = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Use Cases", href: "#use-cases" },
  { name: "Staking", href: "#staking" },
];

const PROTOCOL_LINKS = [
  { name: "Roadmap", href: "#roadmap" },
  { name: "Tokenomics", href: "#tokenomics" },
  { name: "FAQ", href: "#faq" },
];

/* =========================================
   FOOTER COMPONENT
========================================= */

const Footer = () => {
  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer
      aria-label="AETHERIS DEFI footer"
      className="relative w-full font-sans text-white bg-[linear-gradient(135deg,#070A14_0%,#101C2E_55%,#172C40_100%)] border-t border-[#E6B94A]/30"
    >
      {/* TOP GOLD LINE */}

      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F5C542]/70 to-transparent pointer-events-none"
      />

      {/* MAIN CONTAINER */}

      <div
        className="mx-auto px-5 py-9 w-full max-w-[1380px] sm:px-8 lg:px-12"
      >
        {/* =========================================
            FOOTER GRID

            <= 530px : CENTERED / 1 COLUMN
            >= 531px : 2 COLUMNS
            >= 1024px: ORIGINAL 4 COLUMNS
        ========================================= */}

        <div
          className="grid grid-cols-1 gap-8 min-[531px]:grid-cols-2 max-[530px]:justify-items-center max-[530px]:gap-9 max-[530px]:text-center lg:grid-cols-[1.45fr_0.85fr_0.85fr_0.95fr]"
        >
          {/* =================================
              COLUMN 1: BRAND
          ================================= */}

          <div
            className="min-w-0 max-[530px]:flex max-[530px]:w-full max-[530px]:flex-col max-[530px]:items-center max-[530px]:text-center"
          >
            {/* LOGO */}

            <a
              href="#home"
              className="inline-flex items-center justify-center gap-3"
            >
              <img
                src={logo}
                alt="AETHERIS DEFI Logo"
                className="object-contain h-18 w-auto max-w-full"
              />
            </a>

            {/* DESCRIPTION */}

            <p
              className="mt-2.5 max-w-xs max-[530px]:mx-auto max-[530px]:text-center text-xs leading-relaxed text-white/65 sm:text-[13px]"
            >
              Decentralized Finance. Built on Transparency.
              A BEP-20 ecosystem on BNB Smart Chain.
            </p>

            {/* SOCIAL ICONS */}

            <div
              className="flex items-center justify-center gap-2.5 mt-4 min-[531px]:justify-start max-[530px]:w-full max-[530px]:justify-center"
            >
              {SOCIAL_LINKS.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="flex items-center justify-center h-8 w-8 text-[#F5C542] bg-[#101C2E]/50 rounded-full border-[#E6B94A]/40 transition-all duration-200 backdrop-blur-md border hover:-translate-y-0.5 hover:border-[#FFE08A] hover:bg-[#F5C542]/15 hover:text-white"
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* =================================
              COLUMN 2: ECOSYSTEM
          ================================= */}

          <div
            className="min-w-0 max-[530px]:flex max-[530px]:w-full max-[530px]:flex-col max-[530px]:items-center max-[530px]:text-center"
          >
            <h4
              className="mb-3 text-xs font-semibold tracking-[0.18em] text-[#F5C542] uppercase"
            >
              Ecosystem
            </h4>

            <ul
              className="max-[530px]:w-full max-[530px]:text-center space-y-2"
            >
              {NAVIGATION_LINKS.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-xs text-white/75 transition-colors duration-200 hover:text-[#FFE08A] sm:text-[13px]"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* =================================
              COLUMN 3: PROTOCOL
          ================================= */}

          <div
            className="min-w-0 max-[530px]:flex max-[530px]:w-full max-[530px]:flex-col max-[530px]:items-center max-[530px]:text-center"
          >
            <h4
              className="mb-3 text-xs font-semibold tracking-[0.18em] text-[#F5C542] uppercase"
            >
              Protocol
            </h4>

            <ul
              className="max-[530px]:w-full max-[530px]:text-center space-y-2"
            >
              {PROTOCOL_LINKS.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-xs text-white/75 transition-colors duration-200 hover:text-[#FFE08A] sm:text-[13px]"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* =================================
              COLUMN 4: ACCOUNT
          ================================= */}

          <div
            className="min-w-0 max-[530px]:flex max-[530px]:w-full max-[530px]:flex-col max-[530px]:items-center max-[530px]:text-center"
          >
            <h4
              className="mb-3 text-xs font-semibold tracking-[0.18em] text-[#F5C542] uppercase"
            >
              Account
            </h4>

            <div
              className="flex flex-col items-start gap-2.5 max-[530px]:w-full max-[530px]:items-center"
            >
              {/* LOGIN */}

              <a
                href="/login"
                className="inline-flex items-center justify-between gap-3 px-4 py-2 min-w-[140px] text-xs font-bold text-black bg-gradient-to-b from-[#FFE98A] via-[#F3BF47] to-[#B8860B] rounded-lg border-[#F3BF47] transition-all duration-300 border hover:-translate-y-0.5 hover:shadow-[0_0_18px_rgba(255,215,0,0.3)]"
              >
                <span>Login</span>

                <ArrowUpRight
                  className="h-3.5 w-3.5 text-black"
                />
              </a>

              {/* SIGN UP */}

              <a
                href="/signup"
                className="inline-flex items-center justify-between gap-3 px-4 py-2 min-w-[140px] text-xs font-bold text-black bg-gradient-to-b from-[#FFE98A] via-[#F3BF47] to-[#B8860B] rounded-lg border-[#F3BF47] transition-all duration-300 border hover:-translate-y-0.5 hover:shadow-[0_0_18px_rgba(255,215,0,0.3)]"
              >
                <span>Sign Up</span>

                <ArrowUpRight
                  className="h-3.5 w-3.5"
                  strokeWidth={2.2}
                />
              </a>
            </div>
          </div>
        </div>

        {/* =========================================
            DISCLAIMER
        ========================================= */}

        <div
          role="note"
          aria-label="Disclaimer"
          className="flex items-start gap-2.5 mt-7 px-4 py-3 max-[530px]:flex-col max-[530px]:items-center max-[530px]:justify-center max-[530px]:gap-3 max-[530px]:text-center bg-[#070A14]/40 rounded-xl border-white/10 backdrop-blur-md border"
        >
          <ShieldAlert
            className="mt-0.5 h-4 w-4 max-[530px]:mt-0 text-[#F5C542] shrink-0"
            strokeWidth={1.8}
          />

          <p
            className="max-[530px]:text-center text-[11px] leading-relaxed text-white/60"
          >
            <strong className="font-semibold text-white/80">
              Disclaimer:
            </strong>{" "}
            Cryptocurrency and DeFi activities involve market
            volatility, liquidity limitations, and smart
            contract risks. Staking rates and token values
            are not guaranteed. Information provided is
            for general informational purposes only and
            does not constitute financial, investment,
            or legal advice.
          </p>
        </div>

        {/* =========================================
            BOTTOM COPYRIGHT BAR
        ========================================= */}

        <div
          className="flex flex-col items-center justify-between gap-3 mt-5 pt-4 min-[531px]:flex-row max-[530px]:items-center max-[530px]:justify-center max-[530px]:text-center border-t border-white/10"
        >
          {/* COPYRIGHT */}

          <div
            className="flex flex-wrap items-center justify-center gap-3 min-[531px]:justify-start max-[530px]:w-full max-[530px]:flex-col max-[530px]:gap-2 max-[530px]:text-center text-[11px] text-white/55"
          >
            <span>
              &copy; {new Date().getFullYear()} AETHERIS DEFI.
              All rights reserved.
            </span>

            <span
              className="max-[530px]:hidden text-white/25"
            >
              &bull;
            </span>

            <span
              className="font-medium text-[#F5C542]/85"
            >
              BNB Smart Chain &bull; BEP-20 ($AETHX)
            </span>
          </div>

          {/* BACK TO TOP */}

          <button
            type="button"
            onClick={handleScrollTop}
            className="inline-flex items-center gap-1.5 max-[530px]:mt-2 max-[530px]:justify-center text-[11px] font-semibold tracking-wider text-[#F5C542] transition-colors cursor-pointer uppercase hover:text-white"
          >
            <span>Back to top</span>

            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
