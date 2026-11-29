"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { StoreBadges } from "@/components/StoreBadges";

const EASE = [0.22, 1, 0.36, 1] as const;

const FEATURES = [
  "Réservez vos kilos supplémentaires en quelques secondes.",
  "Retrouvez votre QR code bagage, même hors ligne.",
  "Suivez chaque étape de votre bagage en temps réel.",
  "Proposez vos kilos inutilisés, selon les accords compagnies.",
];

const TABS = [
  { label: "Accueil", d: "M4 11 12 4l8 7v9h-5v-6H9v6H4z", on: true },
  { label: "Réserver", d: "M5 6h14v14H5zM5 10h14M9 3v4M15 3v4" },
  { label: "Suivi", d: "M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" },
  { label: "Voyages", d: "M4 8h16v10H4zM9 8V5h6v3" },
  { label: "Profil", d: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0" },
];

function AppScreen() {
  return (
    <div className="ap-screen">
      <div className="ap-status">
        <span>9:41</span>
        <span>●●● ▮</span>
      </div>
      <div className="ap-header">
        <Image src="/brand-logo.jpg" alt="" width={739} height={208} />
        <span className="ap-avatar">
          <svg viewBox="0 0 24 24" width="16" height="16">
            <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
        </span>
      </div>
      <div className="ap-hero">
        <b>
          Bienvenue <em>à bord.</em>
        </b>
        <span>Des services premium de bagages pour un voyage plus fluide.</span>
      </div>
      <div className="ap-body">
        <div className="ap-h">Mon prochain voyage</div>
        <div className="ap-trip">
          <div className="ap-trip-top">
            <span>Paris CDG → Abidjan ABJ</span>
            <i>Voyage de démo</i>
          </div>
          <div className="ap-trip-route">
            CDG <span /> ✈ <span /> ABJ
          </div>
          <div className="ap-trip-foot">
            <span>18/11/2026 · Exemple</span>
            <b>Voir le suivi →</b>
          </div>
        </div>
        <div className="ap-h">Mes services</div>
        <div className="ap-tiles">
          <div>
            <i>kg</i>
            <b>Bagages en plus</b>
          </div>
          <div>
            <i>⌖</i>
            <b>Suivre un bagage</b>
          </div>
        </div>
      </div>
      <div className="ap-tabs">
        {TABS.map((t) => (
          <span key={t.label} className={t.on ? "on" : ""}>
            <svg viewBox="0 0 24 24" width="18" height="18">
              <path d={t.d} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
            </svg>
            {t.label}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function AppPromo() {
  return (
    <section className="app-promo">
      <div className="wrap app-promo-grid">
        <div className="app-promo-copy">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <div className="kicker">APPLICATION MOBILE</div>
            <h2>
              Votre voyage, <em>dans votre poche.</em>
            </h2>
            <p>
              Téléchargez l&apos;application Sky Baggage Signature : réservation, QR code et suivi de vos bagages, partout avec vous.
            </p>
          </motion.div>
          <ol>
            {FEATURES.map((f, i) => (
              <motion.li
                key={f}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.7, delay: 0.1 + i * 0.12, ease: EASE }}
              >
                <span>{String(i + 1).padStart(2, "0")}</span>
                {f}
              </motion.li>
            ))}
          </ol>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
          >
            <StoreBadges />
          </motion.div>
        </div>

        <div className="app-promo-visual" aria-hidden="true">
          <span className="app-promo-glow" />
          <motion.div
            className="ap-phone-wrap"
            initial={{ opacity: 0, y: 80, rotate: 6 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.1, ease: EASE }}
          >
            <div className="ap-phone">
              <span className="ap-island" />
              <AppScreen />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
