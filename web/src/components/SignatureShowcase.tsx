"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

const ITEMS: { title: string; desc: string; icon: ReactNode }[] = [
  {
    title: "Expérience premium",
    desc: "Une expérience de voyage surélevée avec un accompagnement personnalisé.",
    icon: <path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z" />,
  },
  {
    title: "Voyage sécurisé",
    desc: "Réservation claire, franchises vérifiées et mises à jour fiables.",
    icon: (
      <>
        <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" />
        <path d="M8.5 12l2.5 2.5 4.5-5" />
      </>
    ),
  },
  {
    title: "Suivi connecté",
    desc: "Les étapes de votre bagage, selon les données des partenaires autorisés.",
    icon: (
      <>
        <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </>
    ),
  },
];

function rise(delay: number) {
  return {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.8, delay, ease: EASE },
  };
}

export default function SignatureShowcase() {
  return (
    <section className="ab">
      <div className="wrap ab-grid">
        <div className="ab-visual" aria-hidden="true">
          <motion.span
            className="ab-block"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: EASE }}
          />
          <motion.div
            className="ab-photo"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            whileInView={{ clipPath: "inset(0 0 0% 0)" }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.2, delay: 0.2, ease: EASE }}
          />
          <motion.div className="ab-stat" {...rise(0.6)}>
            <strong>4</strong>
            <span>
              Formules
              <br />
              de franchise
            </span>
          </motion.div>
        </div>

        <div className="ab-copy">
          <motion.div {...rise(0)}>
            <div className="kicker">L&apos;EXPÉRIENCE SIGNATURE</div>
            <h2>
              Le voyage premium, <em>signé pour vous.</em>
            </h2>
            <p>
              Sky Baggage Signature réunit l&apos;achat de kilos supplémentaires, la revente de franchises et le suivi de vos bagages dans un
              seul parcours, pensé pour voyager l&apos;esprit tranquille.
            </p>
          </motion.div>
          <ul className="ab-features">
            {ITEMS.map((it, i) => (
              <motion.li key={it.title} {...rise(0.15 + i * 0.12)}>
                <svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true">
                  <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round">
                    {it.icon}
                  </g>
                </svg>
                <div>
                  <h3>{it.title}</h3>
                  <p>{it.desc}</p>
                </div>
              </motion.li>
            ))}
          </ul>
          <motion.div className="ab-sign" {...rise(0.55)}>
            <div>
              <b>Sky Baggage Signature</b>
              <span>Premium Baggage Experience</span>
            </div>
            <svg className="ab-signature" viewBox="0 0 220 70" aria-hidden="true">
              <motion.path
                d="M8 48 C 20 20, 40 14, 44 30 C 47 44, 28 58, 22 50 C 16 40, 52 30, 70 36 C 84 41, 76 54, 70 50 C 64 44, 92 26, 104 34 C 112 40, 100 52, 112 48 C 126 42, 128 30, 140 34 C 150 38, 140 50, 152 46 C 166 40, 172 28, 186 32 C 196 35, 190 46, 212 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2, delay: 0.8, ease: "easeInOut" }}
              />
            </svg>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
