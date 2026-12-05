"use client";

import { useState, useEffect } from "react";
import Brand from "@/components/Brand";
import Image from "next/image";
import QRCode from "@/components/QRCode";
import Select from "@/components/Select";
import DatePicker from "@/components/DatePicker";
import SiteHeader from "@/components/SiteHeader";
import HeroCarousel from "@/components/HeroCarousel";
import SignatureShowcase from "@/components/SignatureShowcase";
import ServiceShowcase from "@/components/ServiceShowcase";
import AppPromo from "@/components/AppPromo";
import FaqStats, { FAQS } from "@/components/FaqStats";
import Newsletter from "@/components/Newsletter";
import { StoreBadges } from "@/components/StoreBadges";
import { Reveal } from "@/components/Reveal";
import { AnimatePresence, MotionConfig, motion } from "motion/react";

const STAGES = [
  { title: "Bagage enregistré", desc: "Le bagage a été accepté au point de dépôt. (simulation)", en: "Checked in" },
  { title: "Contrôle et tri", desc: "Le bagage est dirigé vers la zone de départ. (simulation)", en: "Sorted" },
  { title: "Chargement à bord", desc: "Le chargement est déclaré pour le vol. (simulation)", en: "Loaded" },
  { title: "Arrivée à destination", desc: "Le bagage est signalé à l'aéroport d'arrivée. (simulation)", en: "Arrived" },
  { title: "Disponible à la récupération", desc: "Le bagage est mis à disposition du voyageur. (simulation)", en: "Collected" },
];

const ORIGINS = [
  { value: "CDG", label: "Paris CDG" },
  { value: "ORY", label: "Paris Orly" },
  { value: "LYS", label: "Lyon LYS" },
];
const DESTINATIONS = [
  { value: "ABJ", label: "Abidjan ABJ" },
  { value: "DXB", label: "Dubaï DXB" },
  { value: "LHR", label: "Londres LHR" },
];
const AIRLINES = [{ value: "demo", label: "Partenaire démo" }];
const CONTACT_NEEDS = [
  { value: "extra", label: "Demande de bagages supplémentaires" },
  { value: "airline", label: "Partenariat compagnie aérienne" },
  { value: "other", label: "Assistance / autre demande" },
];
const RESALE_OPTIONS = [
  {
    label: "Économique",
    options: [
      { value: "eco-12", label: "Économique · 12 kg" },
      { value: "eco-23", label: "Économique · 23 kg" },
    ],
  },
  {
    label: "Business",
    options: [
      { value: "bus-18", label: "Business · 18 kg" },
      { value: "bus-32", label: "Business · 32 kg" },
    ],
  },
];

const defaultState = {
  siteTab: "home",
  lang: "fr",
  origin: "CDG",
  dest: "ABJ",
  date: "2026-11-18",
  airline: "Partenaire démo",
  selectedKg: 0,
  selectedPrice: 0,
  quoteVisible: false,
  tracking: 2,
  contactDone: false,
};

const storageKey = "sky-baggage-signature-demo-2";

function readStoredState(): typeof defaultState {
  if (typeof window === "undefined") return { ...defaultState };
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey) || "{}");
    return { ...defaultState, ...saved };
  } catch {
    return { ...defaultState };
  }
}

function saveState(state: typeof defaultState) {
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    // ignore
  }
}

// helpers
function brandCompact(compact = false) {
  return <Brand compact={compact} />;
}

function timeline(currentTracking: number) {
  return (
    <div className="timeline">
      {STAGES.map((r, i) => (
        <div key={i} className={`tline ${i < currentTracking ? "done" : i === currentTracking ? "active" : ""}`} style={{ animationDelay: `${i * 0.12}s` }}>
          <div className="dot">{i < currentTracking ? "✓" : i + 1}</div>
          <div>
            <strong>{r.title}</strong>
            <p>{r.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function route(state: typeof defaultState) {
  return (
    <div className="route-plate">
      <div className="airline">VOTRE VOYAGE · DÉMONSTRATION</div>
      <div className="route-line">
        <span>{state.origin}</span>
        <div className="dash" />
        <span>{state.dest}</span>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", color: "#dce5ee", fontSize: 11 }}>
        <span>{state.origin === "CDG" ? "Paris Charles-de-Gaulle" : state.origin === "ORY" ? "Paris Orly" : "Lyon"}</span>
        <span>{state.dest === "ABJ" ? "Abidjan" : state.dest === "DXB" ? "Dubaï" : "Londres"}</span>
      </div>
      <div style={{ marginTop: 17 }}>
        <span className="tag demo">18 nov. 2026 · Voyage fictif</span>
      </div>
    </div>
  );
}

function airportForm(state: typeof defaultState, onChange: (changes: Partial<typeof defaultState>) => void, context: string) {
  const rowClass = context === "home" ? "form-row" : "cols2";
  return (
    <div className={rowClass}>
      <div className="field">
        <label htmlFor={`${context}-origin`}>Départ</label>
        <Select inputId={`${context}-origin`} options={ORIGINS} value={state.origin} onChange={(origin) => onChange({ origin })} />
      </div>
      <div className="field">
        <label htmlFor={`${context}-dest`}>Destination</label>
        <Select inputId={`${context}-dest`} options={DESTINATIONS} value={state.dest} onChange={(dest) => onChange({ dest })} />
      </div>
      <div className="field">
        <label htmlFor={`${context}-airline`}>Compagnie</label>
        <Select inputId={`${context}-airline`} options={AIRLINES} value="demo" isDisabled />
      </div>
      <div className="field">
        <label htmlFor={`${context}-date`}>Date du voyage</label>
        <DatePicker id={`${context}-date`} value={state.date} onChange={(date) => onChange({ date })} />
      </div>
    </div>
  );
}

function offers(onBuy: (kg: number) => void) {
  const cabins = ["Économique", "Business"];
  return cabins.map((cabin, ci) => (
    <div key={cabin}>
      <h3 style={{ margin: "20px 0 12px" }}>{cabin}</h3>
      <div className="quotes" style={{ gridTemplateColumns: "repeat(2, minmax(0,1fr))" }}>
        {(ci === 0 ? [12, 23] : [18, 32]).map((kg) => (
          <div key={kg} className="quote">
            <div>
              <span className="eyebrow">{cabin}</span>
              <div style={{ margin: "12px 0" }}>
                <strong>{kg} kg</strong>
              </div>
              <p className="tiny">Tarif à définir</p>
            </div>
            <button className="btn small" onClick={() => onBuy(kg)}>
              Choisir →
            </button>
          </div>
        ))}
      </div>
    </div>
  ));
}

function confirmation(state: typeof defaultState, onToTrack: () => void, onClear: () => void) {
  return (
    <div className="tracking-card">
      <span className="tag">✓ Réservation de démonstration</span>
      <h3 style={{ margin: "12px 0" }}>
        {state.selectedKg === 12 || state.selectedKg === 23 ? "Économique" : "Business"} · {state.selectedKg} kg
      </h3>
      <p className="muted" style={{ marginBottom: 15 }}>
        Prix des kilos : à définir. Assurance bagage : 5 €. Total : à définir. Aucun paiement ni émission de bagage n'a été effectué.
      </p>
      <div className="qr-wrap">
        <QRCode />
        <div>
          <strong>SBS-DEMO-001</strong>
          <p className="tiny">À présenter lors d'un test au stand fictif. QR non relié à une compagnie.</p>
        </div>
      </div>
      <div style={{ marginTop: 18, display: "flex", gap: 10, flexWrap: "wrap" }}>
        <button className="btn dark small" onClick={onToTrack}>
          Suivre le bagage →
        </button>
        <button className="btn outline small" onClick={onClear}>
          Nouvelle simulation
        </button>
      </div>
    </div>
  );
}

function journeySteps() {
  const items = [
    { t: "Choisissez vos kilos", d: "Sélectionnez votre itinéraire, vérifiez votre franchise et choisissez vos options disponibles." },
    { t: "Confirmez la réservation", d: "Consultez le récapitulatif et recevez votre confirmation avec les instructions pour votre voyage." },
    { t: "Suivez vos bagages", d: "Consultez les étapes vérifiées de votre voyage depuis votre tableau de bord personnel." },
  ];
  return (
    <section className="signature-steps" id="comment-ca-marche">
      <svg className="steps-curve" viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 90 C 420 250, 980 275, 1290 185 C 1395 150, 1430 70, 1440 0 V260 H0 Z" />
      </svg>
      <div className="wrap steps-inner">
        <Reveal className="steps-head">
          <div className="steps-kicker">VOYAGE FLUIDE</div>
          <h2>
            Trois étapes. <em>Un voyage sans friction.</em>
          </h2>
          <p>De la réservation à la récupération, un parcours simple pensé pour voyager l&apos;esprit tranquille.</p>
        </Reveal>
        <ol className="steps-grid">
          {items.map((it, i) => (
            <Reveal key={it.t} as="li" className="step" delay={0.15 + i * 0.18}>
              <span className="step-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="26" height="26">
                  <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <h3>
                {i + 1}. {it.t}
              </h3>
              <p>{it.d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function footer(onNavigate: (tab: string) => void) {
  const navigation = [
    { id: "home", label: "Accueil" },
    { id: "buy", label: "Bagages en plus" },
    { id: "sell", label: "Revente de kilos" },
    { id: "track", label: "Suivi" },
    { id: "how", label: "Comment ça marche" },
  ];
  const usefulLinks = [
    { id: "partners", label: "Partenaires" },
    { id: "about", label: "Notre histoire" },
    { id: "help", label: "Centre d'aide & FAQ" },
    { id: "contact", label: "Contact" },
  ];
  const linkList = (links: { id: string; label: string }[]) => (
    <ul>
      {links.map((l) => (
        <li key={l.id}>
          <button onClick={() => onNavigate(l.id)}>{l.label}</button>
        </li>
      ))}
    </ul>
  );
  return (
    <footer className="signature-footer">
      <div className="wrap">
        <div className="footer-cta">
          <div className="footer-cta-title">
            Une question ?
            <br />
            <em>Parlons de votre voyage.</em>
          </div>
          <span className="footer-cta-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="34" height="34">
              <path
                d="M21 12a8 8 0 0 1-11.8 7L4 20l1.1-4.6A8 8 0 1 1 21 12Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path d="M8.5 11h7M8.5 14h4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </span>
          <div className="footer-cta-contact">
            <button onClick={() => onNavigate("contact")}>
              Contactez-nous <span aria-hidden="true">→</span>
            </button>
            <span>France · Côte d&apos;Ivoire · International</span>
          </div>
        </div>
      </div>
      <div className="wrap footer-grid">
        <div className="footer-col footer-brand">
          <h4>À propos</h4>
          {brandCompact()}
          <p>Des services premium de bagages aériens : des kilos en plus, la revente et le suivi de vos bagages, dans une seule expérience.</p>
        </div>
        <nav className="footer-col" aria-label="Navigation">
          <h4>Navigation</h4>
          {linkList(navigation)}
        </nav>
        <nav className="footer-col" aria-label="Liens utiles">
          <h4>Liens utiles</h4>
          {linkList(usefulLinks)}
        </nav>
        <div className="footer-col footer-news">
          <h4>Newsletter</h4>
          <p>Nouveautés, destinations et offres en avant-première.</p>
          <Newsletter />
          <StoreBadges />
        </div>
      </div>
      <div className="footer-bottom">
        <div className="wrap">© 2026 Sky Baggage Signature. Tous droits réservés. Maquette interactive · réservations et suivi simulés.</div>
      </div>
    </footer>
  );
}

function pageHeader(title: string, subtitle: string, kicker = "SKY BAGGAGE SIGNATURE") {
  return (
    <div className="pagehead">
      <span className="pagehead-glow" aria-hidden="true" />
      <Reveal>
        <div className="kicker">{kicker}</div>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </Reveal>
    </div>
  );
}

function faq() {
  return FAQS.map((f) => (
    <details key={f.q}>
      <summary>{f.q}</summary>
      <p>{f.a}</p>
    </details>
  ));
}

function contactForm(onSubmit: () => void, contactDone: boolean) {
  return (
    <div className="contactcard">
      <div className="cols2">
        <div className="field">
          <label>Votre nom</label>
          <input placeholder="Votre nom" />
        </div>
        <div className="field">
          <label>Adresse e-mail</label>
          <input type="email" placeholder="vous@exemple.com" />
        </div>
      </div>
      <div className="field" style={{ margin: "15px 0" }}>
        <label htmlFor="contact-need">Votre besoin</label>
        <Select inputId="contact-need" options={CONTACT_NEEDS} defaultValue="extra" />
      </div>
      <div className="field">
        <label>Parlez-nous de votre projet</label>
        <textarea placeholder="Votre message…" />
      </div>
      <button className="btn" style={{ marginTop: 16 }} onClick={onSubmit}>
        Préparer ma demande ↗
      </button>
      <p className="tiny" style={{ marginTop: 9 }}>
        Aperçu de démonstration : aucun message n'est envoyé ni conservé sur un serveur.
      </p>
      {contactDone && <div className="result">Votre demande de démonstration est prête. Aucun message n'a été envoyé.</div>}
    </div>
  );
}

// Site views
function marquee() {
  const routes = ["Paris CDG", "Abidjan ABJ", "Dubaï DXB", "Londres LHR", "Paris Orly", "Lyon LYS"];
  const row = routes.map((r) => (
    <span key={r}>
      {r} <i aria-hidden="true">✦</i>
    </span>
  ));
  return (
    <div className="marquee" aria-label={`Destinations de la démonstration : ${routes.join(", ")}`}>
      <div className="marquee-track" aria-hidden="true">
        {row}
        {row}
      </div>
    </div>
  );
}

function siteHome(onNavigate: (tab: string) => void) {

  return (
    <>
      <HeroCarousel onNavigate={onNavigate} />
      {marquee()}
      <SignatureShowcase />
      <ServiceShowcase onNavigate={onNavigate} />
      <FaqStats />
      {journeySteps()}
      <AppPromo />
    </>
  );
}

export default function Home() {
  const [state, setState] = useState<typeof defaultState>(defaultState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(readStoredState());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) saveState(state);
  }, [state, hydrated]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [state.siteTab]);

  const update = (changes: Partial<typeof defaultState>) => setState((s) => ({ ...s, ...changes }));

  const siteHeader = () => <SiteHeader current={state.siteTab} onNavigate={(tab) => update({ siteTab: tab })} />;

  const siteFooter = () => footer((tab) => update({ siteTab: tab }));

  const renderSite = () => {
    if (!hydrated) return null;
    const tab = state.siteTab;
    let content = null;
    if (tab === "home") content = siteHome((tab) => update({ siteTab: tab }));
    else if (tab === "buy") {
      content = (
        <>
          {pageHeader("Achetez votre franchise supplémentaire.", "Découvrez le parcours de réservation des bagages supplémentaires en quelques étapes. Économique : 12 kg ou 23 kg. Business : 18 kg ou 32 kg. Tarifs à définir.", "BUY EXTRA BAGGAGE")}
          <div className="wrap pagebody" style={{ maxWidth: 1180, margin: "0 auto" }}>
            <div className="booking-layout">
              <div className="tracking-card">
                <h3 style={{ marginBottom: 20 }}>Votre recherche de voyage</h3>
                {airportForm(state, update, "page")}
                <div style={{ marginTop: 20 }}>
                  <button className="btn dark" onClick={() => update({ quoteVisible: true })}>
                    Rechercher des offres →
                  </button>
                </div>
                {state.quoteVisible && (
                  <>
                    <hr className="divider" />
                    <h3 style={{ marginBottom: 18 }}>Offres de démonstration</h3>
                    {offers((kg) => update({ selectedKg: kg, selectedPrice: 0 }))}
                  </>
                )}
                {state.selectedKg > 0 && (
                  <>
                    <hr className="divider" />
                    {confirmation(state, () => update({ siteTab: "track" }), () => update({ selectedKg: 0, selectedPrice: 0, quoteVisible: false }))}
                  </>
                )}
              </div>
              <div className="summary">
                <div className="kicker">VOTRE SÉCURITÉ</div>
                <h3 style={{ margin: "12px 0" }}>Une réservation encadrée</h3>
                <ul>
                  <li>Offres conditionnées par les compagnies</li>
                  <li>Conditions et tarifs clairement indiqués</li>
                  <li>Confirmation et justificatif</li>
                  <li>Aucun débit dans ce prototype</li>
                </ul>
                <div className="notice">Les données présentées ici sont fictives. Aucune compagnie aérienne n'est techniquement reliée à ce prototype.</div>
              </div>
            </div>
          </div>
        </>
      );
    } else if (tab === "track") {
      content = (
        <>
          {pageHeader("Chaque étape, en toute transparence.", "Retrouvez votre dossier grâce à sa référence ou à son QR code. Ici, le parcours est simulé pour illustrer l'expérience.", "TRACK MY BAGGAGE")}
          <div className="wrap pagebody" style={{ maxWidth: 1180, margin: "0 auto" }}>
            <div className="booking-layout">
              <div className="tracking-card">
                {route(state)}
                <div style={{ display: "flex", justifyContent: "space-between", gap: 15, flexWrap: "wrap", alignItems: "center", marginBottom: 20 }}>
                  <div>
                    <span className="tag demo">Suivi de démonstration</span>
                    <h3 style={{ margin: "10px 0 3px" }}>Valise principale</h3>
                    <p className="tiny">Référence : SBS-DEMO-001</p>
                  </div>
                  <div className="qr-wrap">
                    <QRCode />
                    <span className="tiny">Scan au comptoir<br />habilité</span>
                  </div>
                </div>
                <h3 style={{ marginBottom: 18 }}>Historique de suivi</h3>
                {timeline(state.tracking)}
              </div>
              <div className="summary">
                <h3>Rechercher mon bagage</h3>
                <p className="muted" style={{ fontSize: 12, margin: "9px 0 15px" }}>
                  Entrez la référence fictive SBS-DEMO-001.
                </p>
                <div className="field">
                  <input id="trackingInput" defaultValue="SBS-DEMO-001" aria-label="Référence bagage" />
                </div>
                <button
                  className="btn dark"
                  style={{ marginTop: 13, width: "100%" }}
                  onClick={() => {
                    const inp = document.getElementById("trackingInput") as HTMLInputElement;
                    const msg = document.getElementById("searchResult");
                    if (msg) msg.textContent = inp && inp.value.trim().toUpperCase() === "SBS-DEMO-001" ? "Dossier de démonstration retrouvé." : "Référence inconnue dans ce prototype. Essayez SBS-DEMO-001.";
                  }}
                >
                  Rechercher →
                </button>
                <div id="searchResult" className="tiny" style={{ marginTop: 9 }} />
                <div className="notice blue" style={{ marginTop: 20 }}>
                  Le suivi réel dépend d'événements transmis par les compagnies et prestataires habilités, et non d'une géolocalisation GPS du QR code.
                </div>
              </div>
            </div>
          </div>
        </>
      );
    } else if (tab === "sell") {
      content = (
        <>
          {pageHeader("La flexibilité au service du voyage.", "Un projet de solutions de revente et de redistribution de franchises, uniquement dans le cadre d'accords autorisés par les compagnies partenaires.", "BAGGAGE EXCHANGE")}
          <div className="wrap pagebody" style={{ maxWidth: 1180, margin: "0 auto" }}>
            <div className="cols2">
              <div className="tracking-card">
                <span className="tag demo">Fonctionnalité non active</span>
                <h3 style={{ margin: "18px 0" }}>Revente de franchise</h3>
                <p className="muted">
                  Déclarez votre intérêt pour une future fonctionnalité de revente. Les franchises aériennes sont généralement liées au billet et ne sont pas librement cessibles : tout transfert dépendra des conditions du transporteur.
                </p>
                <div className="field" style={{ margin: "20px 0" }}>
                  <label htmlFor="site-resale-kg">Quantité indicative à proposer</label>
                  <Select inputId="site-resale-kg" options={RESALE_OPTIONS} defaultValue="eco-23" />
                </div>
                <button
                  className="btn dark"
                  onClick={() => {
                    const res = document.getElementById("sellResult");
                    if (res) res.innerHTML = '<div class="result warn">Éligibilité non vérifiable : la revente sera ouverte uniquement avec une autorisation contractuelle des compagnies partenaires.</div>';
                  }}
                >
                  Vérifier l'éligibilité (démo)
                </button>
                <div id="sellResult" />
              </div>
              <div className="summary">
                <div className="kicker">PARTENARIATS</div>
                <h3 style={{ margin: "12px 0" }}>Une place de marché responsable</h3>
                <p className="muted">
                  À terme, seules les franchises autorisées et effectivement transférables pourront être proposées. Le site ne mettra pas en vente des droits de bagages non cédables.
                </p>
              </div>
            </div>
          </div>
        </>
      );
    } else if (tab === "partners") {
      content = (
        <>
          {pageHeader("Construisons le voyage de demain.", "Sky Baggage Signature développe un projet de partenariat avec les compagnies aériennes et les acteurs aéroportuaires.", "PARTENAIRES")}
          <div className="wrap pagebody" style={{ maxWidth: 1180, margin: "0 auto" }}>
            <div className="tracking-card">
              <h3>Compagnies et professionnels</h3>
              <p>
                Échangeons sur la distribution de franchises, la revente autorisée de kilos inutilisés et la transmission des étapes du parcours bagage.
              </p>
              <button className="btn" style={{ marginTop: 20 }} onClick={() => update({ siteTab: "contact" })}>
                Contacter notre équipe →
              </button>
            </div>
          </div>
        </>
      );
    } else if (tab === "about") {
      content = (
        <>
          {pageHeader("Vos bagages. Notre signature.", "Notre ambition est de faciliter l'achat et la revente de kilos inutilisés entre voyageurs et le suivi des bagages.", "À PROPOS")}
          <div className="wrap pagebody" style={{ maxWidth: 1180, margin: "0 auto" }}>
            <Reveal className="about-visual">
              <Image
                src="/logo.jpeg"
                alt="Sky Baggage Signature : achat de bagages, revente de franchises et suivi des bagages"
                width={1024}
                height={683}
                sizes="(max-width: 1180px) 100vw, 1132px"
              />
            </Reveal>
            <div className="tracking-card">
              <h3>Une expérience pensée pour les voyageurs</h3>
              <p>
                SKY BAGGAGE SIGNATURE réunit les besoins de franchise supplémentaire, les kilos disponibles et les informations de suivi dans un même parcours. Cette maquette présente le fonctionnement envisagé du service.
              </p>
              <button className="btn" style={{ marginTop: 20 }} onClick={() => update({ siteTab: "contact" })}>
                Parlons de votre voyage →
              </button>
            </div>
          </div>
        </>
      );
    } else if (tab === "help" || tab === "contact") {
      content = (
        <>
          {pageHeader("Parlons de votre prochain voyage.", "Une question sur les services, un projet de partenariat ou une demande d'accompagnement ?", "CONTACT")}
          <div className="wrap pagebody" style={{ maxWidth: 1180, margin: "0 auto" }}>
            <div className="contact-layout">
              <div>
                <h2>Notre engagement,<br />votre tranquillité.</h2>
                <p className="muted" style={{ marginTop: 18 }}>
                  Sky Baggage Signature ambitionne de réunir commerce de franchises, services et visibilité sur le parcours bagage dans une expérience premium.
                </p>
                <div className="notice" style={{ marginTop: 30 }}>
                  Zone de lancement envisagée : France · Côte d'Ivoire · International. Présentation de concept, sans activité partenaire déclarée.
                </div>
              </div>
              {contactForm(() => update({ contactDone: true }), state.contactDone)}
            </div>
            <div style={{ paddingBottom: 60, maxWidth: 830 }}>
              <h2>Questions fréquentes</h2>
              {faq()}
            </div>
          </div>
        </>
      );
    } else if (tab === "how") {
      content = journeySteps();
    }

    return (
      <MotionConfig reducedMotion="user">
        {siteHeader()}
        <AnimatePresence mode="wait">
          <motion.main
            key={tab}
            className="site-main"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {content}
          </motion.main>
        </AnimatePresence>
        {siteFooter()}
      </MotionConfig>
    );
  };

  return <div id="siteRoot">{renderSite()}</div>;
}
