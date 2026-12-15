import { useState } from "react";
import {
  House,
  HandCoins,
  ArrowRightLeft,
  UserRoundCog,
  Ellipsis,
} from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", Icon: House, href: "#home" },
  { label: "Earn", Icon: HandCoins, href: "#staking" },
  { label: "Trade", Icon: ArrowRightLeft, href: "#use-cases" },
  { label: "Governance", Icon: UserRoundCog, href: "#about" },
  { label: "More", Icon: Ellipsis },
];

const MORE_ITEMS = [
  { label: "About Us", href: "#about" },
  { label: "Use Cases", href: "#use-cases" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Tokenomics", href: "#tokenomics" },
  { label: "FAQ", href: "#faq" },
];

export default function MobileBottomNav() {
  const [active, setActive] = useState("Home");
  const [moreOpen, setMoreOpen] = useState(false);

  const handleClick = (item) => {
    if (item.label === "More") {
      setMoreOpen((prev) => !prev);
      return;
    }

    setActive(
      NAV_ITEMS.some((nav) => nav.label === item.label)
        ? item.label
        : "More"
    );

    setMoreOpen(false);

    const section = document.querySelector(item.href);

    if (section) {
      const offset =
        document.getElementById("aetheris-navbar")
          ?.offsetHeight || 75;

      window.scrollTo({
        top: Math.max(
          0,
          section.getBoundingClientRect().top +
            window.scrollY -
            offset
        ),
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="block md:hidden">

      {/* =================================
          MORE MENU
      ================================= */}

      {moreOpen && (
        <>
          {/* Backdrop */}

          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMoreOpen(false)}
            className="z-[98] fixed inset-0 bg-black/40"
          />

          {/* More Options */}

          <div
            className="z-[99] overflow-hidden fixed right-2 bottom-[calc(58px+env(safe-area-inset-bottom,0px))] w-[180px] bg-[#1B1D24]/95 rounded-lg border-[#B58A43]/50 shadow-xl border backdrop-blur-xl"
          >
            {MORE_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleClick(item)}
                className="block px-4 py-3 w-full text-left text-xs text-[#D0D0D0] border-b border-white/5 transition-colors duration-200 hover:bg-white/5 hover:text-[#E9C778]"
              >
                {item.label}
              </button>
            ))}
          </div>
        </>
      )}

      {/* =================================
          MOBILE BOTTOM NAVIGATION
      ================================= */}

      <nav
        aria-label="Mobile navigation"
        className="z-[100] fixed inset-x-0 bottom-0 pb-[env(safe-area-inset-bottom,0px)] w-full bg-[linear-gradient(180deg,rgba(40,40,46,0.96)_0%,rgba(22,23,29,0.98)_100%)] border-t border-[#B58A43]/65 shadow-[0_-3px_12px_rgba(0,0,0,0.25)] backdrop-blur-xl md:hidden"
      >
        <div className="grid grid-cols-5 mx-auto w-full">

          {NAV_ITEMS.map(({ label, Icon, href }) => {
            const isActive = moreOpen
              ? label === "More"
              : active === label;

            return (
              <button
                key={label}
                type="button"
                onClick={() => handleClick({ label, href })}
                aria-current={
                  isActive && href ? "location" : undefined
                }
                aria-expanded={
                  label === "More" ? moreOpen : undefined
                }
                className={`
                  flex min-h-[54px] min-w-0
                  flex-col items-center justify-center
                  gap-[3px] px-0.5 py-1.5
                  transition-colors duration-200
                  ${
                    isActive
                      ? "text-[#E9C778]"
                      : "text-[#99999D]"
                  }
                `}
              >
                {/* Navigation Icon */}

                <Icon
                  strokeWidth={1.4}
                  aria-hidden="true"
                  className="h-[19px] w-[19px] min-[400px]:h-[21px] min-[400px]:w-[21px] shrink-0"
                />

                {/* Navigation Label */}

                <span
                  className="min-[400px]:text-[11px] whitespace-nowrap text-[10px] font-normal leading-tight"
                >
                  {label}
                </span>
              </button>
            );
          })}

        </div>
      </nav>
    </div>
  );
}