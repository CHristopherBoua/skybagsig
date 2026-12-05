"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import Brand from "@/components/Brand";

type NavLink = { id: string; label: string; desc: string };
type NavGroup = { label: string; links: NavLink[] };

const GROUPS: NavGroup[] = [
  {
    label: "Voyageurs",
    links: [
      { id: "buy", label: "Bagages en plus", desc: "Ajoutez des kilos à votre franchise" },
      { id: "sell", label: "Revente de kilos", desc: "Proposez vos kilos inutilisés" },
      { id: "track", label: "Suivi", desc: "Les étapes de votre bagage" },
      { id: "how", label: "Comment ça marche", desc: "Le parcours en 3 étapes" },
    ],
  },
  {
    label: "Entreprise",
    links: [
      { id: "partners", label: "Partenaires", desc: "Compagnies et aéroports" },
      { id: "about", label: "À propos", desc: "Notre histoire et nos engagements" },
    ],
  },
];

type SiteHeaderProps = {
  current: string;
  onNavigate: (tab: string) => void;
};

export default function SiteHeader({ current, onNavigate }: SiteHeaderProps) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40));

  // Close menus on outside click or Escape.
  useEffect(() => {
    const onPointer = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpenMenu(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const go = (tab: string) => {
    onNavigate(tab);
    setOpenMenu(null);
    setMobileOpen(false);
  };

  const toggle = (name: string) => setOpenMenu((m) => (m === name ? null : name));

  return (
    <header className={`navshell ${scrolled ? "scrolled" : ""}`} ref={headerRef}>
      <motion.div className="scrollbar" style={{ scaleX: progress }} aria-hidden="true" />
      <div className={`navpill ${mobileOpen ? "mobile-open" : ""}`}>
        <button className="navbrand" onClick={() => go("home")} aria-label="Accueil Sky Baggage Signature">
          <Brand compact />
        </button>

        <nav className="navlinks" aria-label="Navigation principale">
          {GROUPS.map((g) => {
            const active = g.links.some((l) => l.id === current);
            const isOpen = openMenu === g.label;
            return (
              <div key={g.label} className="navgroup">
                <button
                  className={`navitem ${active ? "active" : ""}`}
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  onClick={() => toggle(g.label)}
                >
                  {g.label}
                  <span className={`chev ${isOpen ? "up" : ""}`} aria-hidden="true" />
                </button>
                <AnimatePresence>
                {isOpen && (
                  <motion.div
                    className="navmenu"
                    initial={{ opacity: 0, y: -8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.98 }}
                    transition={{ duration: 0.18 }}
                  >
                    {g.links.map((l) => (
                      <button
                        key={l.id}
                        className={current === l.id ? "current" : ""}
                        aria-current={current === l.id ? "page" : undefined}
                        onClick={() => go(l.id)}
                      >
                        <b>{l.label}</b>
                        <span>{l.desc}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
                </AnimatePresence>
              </div>
            );
          })}
          <span className="navdivider" aria-hidden="true" />
          <button
            className={`navitem ${current === "help" || current === "contact" ? "active" : ""}`}
            aria-current={current === "help" ? "page" : undefined}
            onClick={() => go("help")}
          >
            Aide
          </button>
        </nav>

        <div className="navright">
          <div className="navgroup">
            <button
              className="navitem lang"
              aria-expanded={openMenu === "lang"}
              aria-haspopup="true"
              aria-label="FR, langue : français"
              onClick={() => toggle("lang")}
            >
              <span className="flag" aria-hidden="true" />
              FR
              <span className={`chev ${openMenu === "lang" ? "up" : ""}`} aria-hidden="true" />
            </button>
            {openMenu === "lang" && (
              <div className="navmenu right">
                <button className="current" aria-current="true" onClick={() => setOpenMenu(null)}>
                  <b>Français</b>
                </button>
                <button disabled>
                  <b>English</b>
                  <span>Bientôt disponible</span>
                </button>
              </div>
            )}
          </div>
          <button className="navcta" onClick={() => go("buy")}>
            Réserver mes kilos
          </button>
          <button
            className="navburger"
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </div>

        <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            className="navmobile"
            aria-label="Navigation mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            {GROUPS.map((g) => (
              <div key={g.label}>
                <div className="navmobile-title">{g.label}</div>
                {g.links.map((l) => (
                  <button key={l.id} className={current === l.id ? "current" : ""} onClick={() => go(l.id)}>
                    {l.label}
                  </button>
                ))}
              </div>
            ))}
            <button className={current === "help" ? "current" : ""} onClick={() => go("help")}>
              Aide
            </button>
          </motion.nav>
        )}
        </AnimatePresence>
      </div>
    </header>
  );
}
