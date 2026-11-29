"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

const SERVICES: { tab: string; title: string; desc: string; image: string; focus: string; icon: ReactNode }[] = [
  {
    tab: "buy",
    title: "Bagages supplémentaires",
    desc: "Vérifiez les options de kilos supplémentaires éligibles et ajoutez la solution qui correspond à votre voyage.",
    image: "/image3.jpg",
    focus: "75% center",
    icon: (
      <>
        <rect x="6" y="7" width="12" height="13" rx="2" />
        <path d="M9 7V4h6v3M9 11v5M15 11v5M8 20v1.5M16 20v1.5" />
      </>
    ),
  },
  {
    tab: "sell",
    title: "Revente de kilos",
    desc: "Proposez vos kilos inutilisés aux voyageurs, dans le cadre des accords autorisés par les compagnies partenaires.",
    image: "/image1.jpg",
    focus: "70% center",
    icon: <path d="M4 8h13l-3-3M20 16H7l3 3" />,
  },
  {
    tab: "track",
    title: "Suivi du voyage",
    desc: "Accédez à votre dossier et recevez les mises à jour opérationnelles disponibles auprès des sources autorisées.",
    image: "/image2.jpg",
    focus: "78% center",
    icon: (
      <>
        <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </>
    ),
  },
];

export default function ServiceShowcase({ onNavigate }: { onNavigate: (tab: string) => void }) {
  return (
    <section className="sv">
      <div className="sv-band">
        <motion.div
          className="wrap sv-head"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <div className="sv-kicker">NOS SERVICES</div>
          <h2>Chaque détail pris en charge.</h2>
          <span className="sv-rule" aria-hidden="true" />
          <p>Une expérience bagages simplifiée, avant le départ et tout au long du voyage.</p>
        </motion.div>
      </div>
      <div className="wrap sv-cards">
        {SERVICES.map((s, i) => (
          <motion.article
            key={s.tab}
            className="sv-card"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, delay: i * 0.15, ease: EASE }}
          >
            <div className="sv-media">
              <div className="sv-img" style={{ backgroundImage: `url(${s.image})`, backgroundPosition: s.focus }} aria-hidden="true" />
              <span className="sv-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="30" height="30">
                  <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    {s.icon}
                  </g>
                </svg>
              </span>
            </div>
            <div className="sv-body">
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <button className="sv-more" onClick={() => onNavigate(s.tab)}>
                <span>
                  Découvrir <i aria-hidden="true">›</i>
                </span>
                <b aria-hidden="true">⟶</b>
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
