import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { CONTACT } from "../data/menu";

const LINKS = [
  { label: "Story", href: "#story" },
  { label: "Souvláki", href: "#souvlaki" },
  { label: "Menu", href: "#menu" },
  { label: "Visit", href: "#visit" },
];

export const Nav = () => {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <motion.header
      data-testid="site-nav"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className="fixed top-0 inset-x-0 z-50 transition-colors duration-500"
      style={{
        background: solid ? "rgba(255,255,255,0.72)" : "transparent",
        backdropFilter: solid ? "blur(18px)" : "none",
        borderBottom: solid ? "1px solid var(--hair)" : "1px solid transparent",
      }}
    >
      <nav className="max-w-[1500px] mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        <a href="#top" data-testid="nav-logo" className="flex items-center gap-3 group">
          <img
            src="/logo-transparent.png"
            alt="Lucky Corner Fish, Chippery & Souvláki"
            className="h-16 w-16 object-contain transition-transform duration-500 group-hover:rotate-[8deg]"
          />
          <span className="font-mono text-[11px] tracking-[0.28em] uppercase text-[var(--navy)] hidden sm:block leading-tight">
            Lucky&nbsp;Corner
            <span className="block text-[8px] tracking-[0.34em] text-[var(--slate)]">Fish, Chippery &amp; Souvláki</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-10">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={`nav-link-${l.label.toLowerCase()}`}
              className="relative font-mono text-[12px] tracking-[0.2em] uppercase text-[var(--ink)] py-1 group"
            >
              {l.label}
              <span className="absolute left-0 -bottom-0.5 h-px w-0 bg-[var(--azure)] transition-[width] duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <a
          href={CONTACT.phoneHref}
          data-testid="nav-call-btn"
          className="flex items-center gap-2 rounded-full px-5 py-2.5 text-white text-[12px] font-mono tracking-[0.15em] uppercase transition-transform duration-300 hover:scale-[1.04] active:scale-95"
          style={{ background: "var(--navy)" }}
        >
          <Phone size={14} strokeWidth={2.4} />
          <span className="hidden sm:inline">Call to Order</span>
        </a>
      </nav>
    </motion.header>
  );
};
