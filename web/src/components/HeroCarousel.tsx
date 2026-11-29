"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";

type Slide = {
  id: string;
  kicker: string;
  title: string;
  accent: string;
  text: string;
  cta: { label: string; tab: string };
  secondary: { label: string; tab: string };
  image: string;
  /** background-position of the photo, so the subject stays in view in the right-hand panel. */
  focus: string;
};

const SLIDES: Slide[] = [
  {
    id: "plane",
    kicker: "Services premium de bagages aériens",
    title: "Vos bagages.",
    accent: "Notre signature.",
    text: "Achetez ou revendez vos kilos inutilisés et suivez votre bagage dans une seule expérience de confiance.",
    cta: { label: "Découvrir les options", tab: "buy" },
    secondary: { label: "Suivre mes bagages", tab: "track" },
    image: "/image1.jpg",
    focus: "95% center",
  },
  {
    id: "luggage",
    kicker: "Bagages supplémentaires",
    title: "Voyagez plus léger,",
    accent: "emportez plus.",
    text: "Économique 12 ou 23 kg, Business 18 ou 32 kg : ajoutez la franchise qui correspond à votre voyage.",
    cta: { label: "Réserver mes kilos", tab: "buy" },
    secondary: { label: "Comment ça marche", tab: "how" },
    image: "/image3.jpg",
    focus: "92% center",
  },
  {
    id: "tracking",
    kicker: "Suivi connecté",
    title: "Chaque étape,",
    accent: "en temps réel.",
    text: "De l'enregistrement à la récupération, suivez votre bagage selon les données des partenaires autorisés.",
    cta: { label: "Suivre mes bagages", tab: "track" },
    secondary: { label: "Nos partenaires", tab: "partners" },
    image: "/image2.jpg",
    focus: "94% center",
  },
];

const AUTOPLAY_MS = 6500;

function Shapes() {
  return (
    <div className="hero-shapes" aria-hidden="true">
      <svg className="blob-top" viewBox="0 0 600 460" preserveAspectRatio="none">
        <defs>
          <linearGradient id="hb-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f0cf8f" />
            <stop offset="1" stopColor="#b59352" />
          </linearGradient>
          <pattern id="hb-dots" width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.6" fill="#fff" fillOpacity="0.35" />
          </pattern>
        </defs>
        <path d="M0 0 H600 C 560 110 470 150 360 170 C 230 195 170 250 120 330 C 85 390 45 430 0 450 Z" fill="url(#hb-gold)" />
        <path d="M0 0 H600 C 560 110 470 150 360 170 C 230 195 170 250 120 330 C 85 390 45 430 0 450 Z" fill="url(#hb-dots)" />
      </svg>
      <svg className="blob-bottom" viewBox="0 0 420 520" preserveAspectRatio="none">
        <path d="M420 0 C 300 30 230 120 240 240 C 250 360 170 450 40 520 H420 Z" fill="url(#hb-gold)" />
      </svg>
    </div>
  );
}

export default function HeroCarousel({ onNavigate }: { onNavigate: (tab: string) => void }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  const goTo = useCallback((i: number) => setIndex((i + SLIDES.length) % SLIDES.length), []);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || reduceMotion) return;
    const id = window.setTimeout(() => goTo(index + 1), AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [index, paused, goTo]);

  return (
    <section
      ref={sectionRef}
      className="hero-carousel"
      aria-roledescription="carrousel"
      aria-label="Nos services"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") goTo(index + 1);
        if (e.key === "ArrowLeft") goTo(index - 1);
      }}
    >
      <motion.div className="hero-photo" aria-hidden="true" style={{ y: photoY }}>
        {SLIDES.map((s, i) => (
          <div
            key={s.id}
            className={`hero-photo-layer ${i === index ? "active" : ""}`}
            style={{ backgroundImage: `url(${s.image})`, backgroundPosition: s.focus }}
          />
        ))}
      </motion.div>

      <Shapes />

      {SLIDES.map((s, i) => (
        <div
          key={s.id}
          className={`hero-slide ${i === index ? "active" : ""}`}
          role="group"
          aria-roledescription="diapositive"
          aria-label={`${i + 1} sur ${SLIDES.length}`}
          aria-hidden={i !== index}
        >
          <motion.div className="hero-content" style={{ y: contentY, opacity: contentOpacity }}>
            <div className="hero-kicker">{s.kicker}</div>
            <h1>
              {s.title}
              <br />
              <em>{s.accent}</em>
            </h1>
            <p>{s.text}</p>
            <div className="hero-actions">
              <button className="hero-btn" tabIndex={i === index ? 0 : -1} onClick={() => onNavigate(s.cta.tab)}>
                <span className="hero-btn-icon" aria-hidden="true">
                  ✈
                </span>
                {s.cta.label}
              </button>
              <button className="hero-btn ghost" tabIndex={i === index ? 0 : -1} onClick={() => onNavigate(s.secondary.tab)}>
                {s.secondary.label} <span aria-hidden="true">→</span>
              </button>
            </div>
          </motion.div>
        </div>
      ))}

      <div className="hero-controls">
        <button className="hero-arrow" aria-label="Diapositive précédente" onClick={() => goTo(index - 1)}>
          ←
        </button>
        <div className="hero-dots">
          {SLIDES.map((s, i) => (
            <button
              key={s.id}
              className={i === index ? "active" : ""}
              aria-label={`Aller à la diapositive ${i + 1}`}
              aria-current={i === index}
              onClick={() => goTo(i)}
            >
              <span style={i === index && !paused ? { animationDuration: `${AUTOPLAY_MS}ms` } : undefined} />
            </button>
          ))}
        </div>
        <button className="hero-arrow" aria-label="Diapositive suivante" onClick={() => goTo(index + 1)}>
          →
        </button>
      </div>
    </section>
  );
}
