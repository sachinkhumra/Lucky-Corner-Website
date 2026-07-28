import { useState } from "react";
import { motion } from "framer-motion";
import { MENU } from "../data/menu";
import { GreekFlag } from "./GreekFlag";

const rowReveal = {
  hidden: { opacity: 0, y: 18 },
  show: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: i * 0.04 } }),
};

const normalizeDecimals = (s) => s.replace(/\$(\d+)\.(\d)(?!\d)/g, "$$$1.$20");
const priceLabel = (p) => {
  if (!p || p === "—") return "MP";
  const s = p.includes("$") ? p : /^\d/.test(p) ? `$${p}` : p;
  return normalizeDecimals(s);
};

const Category = ({ cat, total }) => (
  <div id={`cat-${cat.id}`} data-testid={`menu-cat-${cat.id}`} className="scroll-mt-40 py-14 lg:py-20 border-t border-[var(--hair)]">
    <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-8 lg:gap-16">
      <div className="lg:sticky lg:top-40 self-start">
        <span className="font-mono text-[var(--azure)] text-xs tracking-[0.2em]">{cat.no} / {total}</span>
        <h3 className="font-display text-4xl lg:text-6xl text-[var(--navy)] tracking-tight leading-[0.95] mt-3">{cat.title}</h3>
        {cat.id === "gyros" && (
          <div className="mt-4 flex items-center gap-2.5" data-testid="greek-flag-accent">
            <GreekFlag className="w-8 h-auto" />
            <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--slate)]">Greek Specialty</span>
          </div>
        )}
        <p className="mt-4 text-[var(--slate)] italic font-display text-lg lg:text-xl">{cat.tagline}</p>
      </div>

      <div>
        {cat.items.map((it, i) => (
          <motion.div
            key={it.name}
            variants={rowReveal}
            custom={i}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-40px" }}
            className="group flex items-end py-4 border-b border-[var(--hair)]"
          >
            <div className="min-w-0">
              <span className="block text-lg lg:text-xl font-semibold text-[var(--ink)] transition-colors duration-300 group-hover:text-[var(--azure)]">
                {it.name}
              </span>
              {it.desc && <span className="block text-sm text-[var(--slate)] mt-0.5 max-w-md">{it.desc}</span>}
            </div>
            <span className="dotted-leader" />
            <span className="font-mono text-[var(--navy)] text-sm lg:text-base whitespace-nowrap pb-0.5">
              {priceLabel(it.price)}
            </span>
          </motion.div>
        ))}
        {cat.note && (
          <p className="mt-6 text-sm text-[var(--slate)] bg-[var(--ice)] rounded-[2px] px-5 py-4 leading-relaxed">
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--navy)] block mb-1">Good to know</span>
            {cat.note}
          </p>
        )}
      </div>
    </div>
  </div>
);

export const MenuSection = () => {
  const [active, setActive] = useState(MENU[0].id);

  const go = (id) => {
    setActive(id);
    document.getElementById(`cat-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="menu" data-testid="menu-section" className="bg-white">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-12 pt-24 lg:pt-36">
        <div className="flex items-center gap-4 mb-6">
          <span className="font-mono text-[11px] tracking-[0.3em] uppercase text-[var(--slate)]">The Menu</span>
          <span className="h-px flex-1 bg-[var(--hair)]" />
        </div>
        <h2 className="font-display text-5xl sm:text-6xl lg:text-8xl text-[var(--navy)] tracking-tighter leading-none">
          Everything, <span className="italic text-[var(--azure)]">golden.</span>
        </h2>
      </div>

      {/* sticky category rail */}
      <div className="sticky top-20 z-30 mt-12" style={{ background: "rgba(255,255,255,0.82)", backdropFilter: "blur(16px)", borderTop: "1px solid var(--hair)", borderBottom: "1px solid var(--hair)" }}>
        <div className="max-w-[1500px] mx-auto px-6 lg:px-12">
          <div className="flex gap-2 overflow-x-auto py-4 no-scrollbar">
            {MENU.map((c) => (
              <button
                key={c.id}
                onClick={() => go(c.id)}
                data-testid={`menu-tab-${c.id}`}
                className="shrink-0 rounded-full px-4 py-2 text-[12px] font-mono tracking-[0.12em] uppercase transition-colors duration-300"
                style={
                  active === c.id
                    ? { background: "var(--navy)", color: "#fff" }
                    : { background: "var(--ice)", color: "var(--slate)" }
                }
              >
                {c.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-[1500px] mx-auto px-6 lg:px-12 pb-10">
        {MENU.map((cat) => (
          <Category key={cat.id} cat={cat} total={String(MENU.length).padStart(2, "0")} />
        ))}
      </div>
      <style>{`.no-scrollbar::-webkit-scrollbar{display:none}.no-scrollbar{-ms-overflow-style:none;scrollbar-width:none}`}</style>
    </section>
  );
};
