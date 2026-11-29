"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { CountUp } from "@/components/Reveal";

const EASE = [0.22, 1, 0.36, 1] as const;

// Shared with the help page FAQ (page.tsx).
export const FAQS = [
  {
    q: "À qui s'adressent les services Sky Baggage Signature ?",
    a: "Aux voyageurs souhaitant accéder à des franchises complémentaires lorsque leur compagnie et leur billet le permettent, ainsi qu'aux partenaires professionnels.",
  },
  {
    q: "La plateforme est-elle déjà reliée à des compagnies aériennes ?",
    a: "Non. Cette démonstration présente un concept ; aucun tarif ni itinéraire ne constitue une offre réelle.",
  },
  {
    q: "Comment fonctionne le suivi par QR code ?",
    a: "Le QR code associe un bagage à un dossier. Les événements de transport nécessitent ensuite des transmissions de données par des acteurs aéroportuaires habilités.",
  },
  {
    q: "Puis-je revendre des kilos non utilisés ?",
    a: "Uniquement si les règles contractuelles de la compagnie concernée l'autorisent. La revente entre voyageurs est désactivée dans cette démonstration.",
  },
];

const STATS = [
  { to: 32, suffix: " kg", label: "Franchise maximale" },
  { to: 4, suffix: "", label: "Formules de franchise" },
  { to: 5, suffix: "", label: "Étapes de suivi" },
  { to: 6, suffix: "", label: "Aéroports en démo" },
];

function WaveLines() {
  return (
    <svg className="fq-waves" viewBox="0 0 600 700" preserveAspectRatio="none" aria-hidden="true">
      {Array.from({ length: 16 }, (_, i) => (
        <path
          key={i}
          d={`M${-60 + i * 22} 700 C ${80 + i * 18} ${520 - i * 6}, ${-40 + i * 20} ${300 - i * 4}, ${220 + i * 22} ${120 - i * 3} S ${520 + i * 6} ${-20}, ${640} ${40 + i * 6}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        />
      ))}
    </svg>
  );
}

export default function FaqStats() {
  const [open, setOpen] = useState(0);
  const baseId = useId();

  return (
    <section className="fq">
      <WaveLines />
      <motion.div
        className="fq-photo"
        aria-hidden="true"
        initial={{ opacity: 0, x: 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1, ease: EASE }}
      />
      <div className="wrap fq-inner">
        <motion.div
          className="fq-copy"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <div className="kicker">QUESTIONS FRÉQUENTES</div>
          <h2>
            Vos questions, <em>nos réponses.</em>
          </h2>
          <div className="fq-list">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              const panelId = `${baseId}-panel-${i}`;
              const buttonId = `${baseId}-btn-${i}`;
              return (
                <div key={f.q} className={`fq-item ${isOpen ? "open" : ""}`}>
                  <h3>
                    <button id={buttonId} aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpen(isOpen ? -1 : i)}>
                      <span>{f.q}</span>
                      <i aria-hidden="true">{isOpen ? "−" : "+"}</i>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="fq-panel"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: EASE }}
                      >
                        <p>{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          className="fq-stats"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
        >
          {STATS.map((s) => (
            <div key={s.label} className="fq-stat">
              <strong>
                <CountUp to={s.to} suffix={s.suffix} />
              </strong>
              <span>{s.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
