// Extrait de web/src/app/page.tsx au commit ff6e0a9 (étiquette maquette-preview-02).
// Fragment non compilable seul : il vivait dans le composant Home et utilisait
// state, update, hydrated, agentStage, setAgentStage et les fonctions d aide du fichier
// (brandCompact, offers, confirmation, airportForm, route, timeline). Voir README.md.

  const appHome = () => (
    <>
      <div className="kicker" style={{ marginTop: 14 }}>PRÊT POUR VOTRE PROCHAIN VOYAGE ?</div>
      <h2 style={{ margin: "9px 0 6px" }}>Voyagez à votre rythme.</h2>
      <p>Vos kilos, vos bagages et vos voyages. Tout simplement.</p>
      <div className="welcomepanel">
        <div className="kicker">VOYAGEZ À VOTRE RYTHME</div>
        <h2>Un peu plus de place. Beaucoup plus de liberté.</h2>
        <p>Trouvez les kilos dont vous avez besoin pour votre prochain départ.</p>
        <button className="btn small" onClick={() => update({ appTab: "buy" })}>Trouver des kilos ↗</button>
      </div>
      <div className="eyebrow" style={{ margin: "16px 0 10px" }}>MON PROCHAIN VOYAGE · EXEMPLE</div>
      <div className="trip-minicard">
        <div className="route-line">
          <span>{state.origin}</span>
          <div className="dash" />
          <span>{state.dest}</span>
        </div>
        <div className="route-mini-meta" style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#6d7d8e" }}>
          <span>18 nov. 2026</span>
          <span>Vol de démonstration</span>
        </div>
        <hr className="divider" style={{ margin: "14px 0" }} />
        <div className="route-mini-meta" style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#6d7d8e" }}>
          <span>Franchise indicative</span>
          <strong style={{ color: "#183148" }}>23 kg</strong>
        </div>
        <button className="btn light small" style={{ width: "100%", marginTop: 13 }} onClick={() => update({ appTab: "track" })}>
          Suivre mon bagage →
        </button>
      </div>
      <div className="actiongrid">
        <button className="actiontile" onClick={() => update({ appTab: "buy" })}>
          <span>▣</span>
          <strong>Acheter des kilos</strong>
        </button>
        <button className="actiontile" onClick={() => update({ appTab: "sell" })}>
          <span>⇧</span>
          <strong>Revendre mes kilos</strong>
        </button>
        <button className="actiontile" onClick={() => update({ appTab: "track" })}>
          <span>⌖</span>
          <strong>Suivre mes bagages</strong>
        </button>
      </div>
      <div className="eyebrow" style={{ margin: "17px 0 10px" }}>DES KILOS POUR VOUS</div>
      {offers(true, (kg) => update({ selectedKg: kg, selectedPrice: 0 }))}
      <div className="card" style={{ marginTop: 15 }}>
        <h3>Mon bagage</h3>
        <span className="tag demo">Statut fictif · {STAGES[state.tracking].title}</span>
        <p style={{ margin: "10px 0" }}>Valise principale · SBS-DEMO-001</p>
        <button className="btn light small" onClick={() => update({ appTab: "track" })}>
          Voir l'acheminement →
        </button>
      </div>
    </>
  );

  const appBuy = () => (
    <>
      <div className="eyebrow" style={{ margin: "15px 0 8px" }}>BUY EXTRA BAGGAGE</div>
      <h2>Vos kilos supplémentaires.</h2>
      <p style={{ margin: "8px 0 18px" }}>Réservez plus de liberté pour votre prochain voyage.</p>
      <div className="card">
        <div className="cols2">
          {airportForm(state, update, "app")}
        </div>
        <button className="btn dark" style={{ width: "100%", marginTop: 14 }} onClick={() => update({ quoteVisible: true })}>
          Rechercher →
        </button>
      </div>
      {state.quoteVisible && (
        <>
          <div className="eyebrow" style={{ margin: "18px 0 9px" }}>OFFRES DE DÉMONSTRATION</div>
          {offers(true, (kg) => update({ selectedKg: kg, selectedPrice: 0 }))}
        </>
      )}
      {state.selectedKg > 0 && (
        <div style={{ marginTop: 15 }}>
          {confirmation(state, () => update({ appTab: "track" }), () => update({ selectedKg: 0, selectedPrice: 0, quoteVisible: false }), true)}
        </div>
      )}
      <div className="notice">Prix et disponibilité entièrement fictifs. Aucun paiement ni émission de droit bagage n'est effectué.</div>
    </>
  );

  const appSell = () => (
    <>
      <div className="eyebrow" style={{ margin: "15px 0 8px" }}>BAGGAGE EXCHANGE</div>
      <h2>Revendre mes kilos.</h2>
      <p style={{ margin: "8px 0 18px" }}>Une fonctionnalité envisagée pour des franchises légalement transférables.</p>
      <div className="card">
        <span className="tag demo">À venir · soumis aux partenaires</span>
        <h3 style={{ margin: "17px 0 12px" }}>Ma franchise disponible</h3>
        <div className="field">
          <label htmlFor="app-resale-kg">Quantité à proposer</label>
          <Select inputId="app-resale-kg" options={RESALE_OPTIONS} defaultValue="eco-23" />
        </div>
        <button
          className="btn dark"
          style={{ width: "100%", marginTop: 16 }}
          onClick={() => {
            const res = document.getElementById("sellResult");
            if (res) res.innerHTML = '<div class="result warn">Éligibilité non vérifiable : la revente sera ouverte uniquement avec une autorisation contractuelle des compagnies partenaires.</div>';
          }}
        >
          Vérifier l'éligibilité →
        </button>
        <div id="sellResult" />
      </div>
      <div className="notice">Les kilos d'un billet ne sont pas nécessairement cessibles. Aucune annonce ni transaction n'est publiée dans cette version.</div>
    </>
  );

  const appTrack = () => (
    <>
      <div className="eyebrow" style={{ margin: "15px 0 8px" }}>TRACK MY BAGGAGE</div>
      <h2>Votre bagage, étape par étape.</h2>
      <p style={{ margin: "8px 0 14px" }}>Visualisez les informations d'acheminement confirmées.</p>
      <div className="card">
        <div className="field">
          <label>Numéro de suivi</label>
          <input id="trackingInput" defaultValue="SBS-DEMO-001" />
        </div>
        <button
          className="btn dark small"
          style={{ marginTop: 10, width: "100%" }}
          onClick={() => {
            const inp = document.getElementById("trackingInput") as HTMLInputElement;
            const msg = document.getElementById("searchResult");
            if (msg) msg.textContent = inp && inp.value.trim().toUpperCase() === "SBS-DEMO-001" ? "Dossier de démonstration retrouvé." : "Référence inconnue dans ce prototype. Essayez SBS-DEMO-001.";
          }}
        >
          Rechercher
        </button>
        <div id="searchResult" />
      </div>
      {route(state)}
      <div className="card">
        <div style={{ display: "flex", justifyContent: "space-between", gap: 6 }}>
          <h3>Historique de suivi</h3>
          <span className="tag demo">SIMULÉ</span>
        </div>
        <div style={{ marginTop: 15 }}>{timeline(state.tracking)}</div>
      </div>
      <div className="card">
        <h3>Valise principale</h3>
        <div className="qr-wrap" style={{ margin: "10px 0 14px" }}>
          <QRCode />
          <div>
            <strong>SBS-DEMO-001</strong>
            <p className="tiny">QR code de démonstration</p>
          </div>
        </div>
        <div className="route-mini-meta" style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#6d7d8e" }}>
          <span>Poids fictif : 23 kg</span>
          <span>Paris → Abidjan</span>
        </div>
      </div>
      <div className="notice blue">Un scan du QR code n'est pas une localisation GPS. Les mises à jour réelles nécessitent une intégration avec les acteurs du transport.</div>
    </>
  );

  const appTrips = () => (
    <>
      <div className="eyebrow" style={{ margin: "15px 0 8px" }}>MY TRIPS</div>
      <h2>Mes voyages.</h2>
      <p style={{ margin: "8px 0 17px" }}>Toutes vos réservations dans un seul espace.</p>
      <div className="trip-minicard">
        <span className="tag demo">Vol fictif · 18 novembre 2026</span>
        <div className="route-line" style={{ margin: "20px 0" }}>
          <span>{state.origin}</span>
          <div className="dash" />
          <span>{state.dest}</span>
        </div>
        <div className="route-mini-meta" style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#6d7d8e" }}>
          <span>Franchise indicative</span>
          <b>23 kg</b>
        </div>
        {state.selectedKg > 0 && (
          <div className="route-mini-meta" style={{ marginTop: 7, display: "flex", justifyContent: "space-between", fontSize: 12, color: "#6d7d8e" }}>
            <span>Supplément choisi (simulation)</span>
            <b>{state.selectedKg === 12 || state.selectedKg === 23 ? "Économique" : "Business"} · {state.selectedKg} kg · Tarif à définir</b>
          </div>
        )}
        <button className="btn dark small" onClick={() => update({ appTab: "track" })} style={{ marginTop: 20, width: "100%" }}>
          Voir le suivi →
        </button>
      </div>
      <div className="card">
        <h3>Mes documents</h3>
        <p>Justificatifs et factures seront accessibles ici lorsque la plateforme sera connectée aux partenaires.</p>
      </div>
    </>
  );

  const appProfile = () => (
    <>
      <div className="eyebrow" style={{ margin: "15px 0 8px" }}>MY ACCOUNT</div>
      <h2>Mon espace.</h2>
      <p style={{ margin: "8px 0 17px" }}>Votre expérience de voyage, au même endroit.</p>
      <div className="card">
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <div style={{ width: 45, height: 45, borderRadius: "50%", background: "#e8d4ac", display: "grid", placeItems: "center", color: "#634e2b", fontSize: 23 }}>◇</div>
          <div>
            <b>Compte démonstration</b>
            <p>Voyageur test</p>
          </div>
        </div>
      </div>
      <div className="card">
        <h3>Assistance</h3>
        <p>Pour toute question sur les bagages, les partenaires ou les conditions de service.</p>
        <button className="btn light small" style={{ marginTop: 10 }} onClick={() => update({ mode: "site", siteTab: "contact" })}>
          Contacter l'équipe →
        </button>
      </div>
      <div className="card">
        <h3>Confidentialité & sécurité</h3>
        <p>Aucune donnée de voyage réelle n'est collectée dans ce prototype.</p>
      </div>
    </>
  );

  const renderApp = () => {
    if (!hydrated) return null;
    const tab = state.appTab;
    let content = null;
    if (tab === "home") content = appHome();
    else if (tab === "buy") content = appBuy();
    else if (tab === "sell") content = appSell();
    else if (tab === "track") content = appTrack();
    else if (tab === "trips") content = appTrips();
    else if (tab === "profile") content = appProfile();

    const features = [
      { icon: "✦", text: "Réservation de franchises supplémentaires" },
      { icon: "◇", text: "QR code lié à votre dossier" },
      { icon: "⌖", text: "Historique de suivi étape par étape" },
      { icon: "⇄", text: "Revente uniquement sous autorisation" },
    ];

    return (
      <div className="app-studio">
        <div className="studio-left">
          <div className="kicker">APPLICATION MOBILE · CONCEPT</div>
          <h1>
            Votre voyage.<br />
            <span>À portée de main.</span>
          </h1>
          <p>
            Une application premium pour acheter vos kilos supplémentaires, consulter vos voyages et suivre les étapes de vos bagages.
          </p>
          {features.map((f) => (
            <div key={f.text} className="studiofeature">
              <span className="sicon">{f.icon}</span>
              {f.text}
            </div>
          ))}
          <div style={{ marginTop: 22 }} className="notice">
            Application iOS/Android simulée dans le navigateur. Aucun service aérien n'est connecté.
          </div>
        </div>
        <div className="phone">
          <div className="mobile-top">
            {brandCompact(true)}
            <span className="tag demo">DÉMO</span>
          </div>
          <div className="mobile-scroll">
            {content}
          </div>
          <nav className="mobile-bottom" aria-label="Navigation application">
            {[
              { id: "home", icon: "⌂", label: "Accueil" },
              { id: "buy", icon: "▣", label: "Acheter" },
              { id: "sell", icon: "⇧", label: "Revendre" },
              { id: "track", icon: "⌖", label: "Suivi" },
            ].map((nav) => (
              <button key={nav.id} className={state.appTab === nav.id ? "on" : ""} onClick={() => update({ appTab: nav.id })}>
                <span>{nav.icon}</span>
                {nav.label}
              </button>
            ))}
          </nav>
        </div>
      </div>
    );
  };

  const renderAgent = () => {
    if (!hydrated) return null;
    return (
      <>
        <div className="agentnav">
          <div className="wrap" style={{ maxWidth: 1180, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
            {brandCompact()}
            <span className="tag demo">ESPACE AGENT · SIMULATION</span>
          </div>
        </div>
        <div className="wrap" style={{ maxWidth: 1180, margin: "0 auto", paddingTop: 40, paddingBottom: 70 }}>
          <div className="kicker">PORTAIL AÉROPORTUAIRE</div>
          <h2 style={{ margin: "13px 0 24px" }}>Enregistrement et traçabilité</h2>
          <div className="agentgrid">
            <div className="agentpane">
              <div className="eyebrow">01 · IDENTIFICATION</div>
              <h2>Scanner le QR code</h2>
              <div className="scanbox">
                <p style={{ color: "#708091" }}>
                  Dans la vraie application, le scanner serait utilisé par un agent habilité.
                </p>
                <QRCode />
                <div style={{ fontSize: 12, fontWeight: 750 }}>SBS-DEMO-001</div>
                <button className="btn dark" style={{ marginTop: 15 }} onClick={() => update({ tracking: Math.max(state.tracking, 1) })}>
                  Simuler le scan →
                </button>
              </div>
              <div className="notice" style={{ marginTop: 20 }}>
                Le bouton simule un scan. Il n'utilise pas la caméra et ne transmet aucune donnée à un aéroport.
              </div>
            </div>
            <div className="agentpane">
              <div className="eyebrow">02 · DOSSIER BAGAGE</div>
              <h2>Valise principale</h2>
              <div className="agentsidemeta"><span>Référence</span><b>SBS-DEMO-001</b></div>
              <div className="agentsidemeta"><span>Voyage</span><b>{state.origin} → {state.dest}</b></div>
              <div className="agentsidemeta"><span>Date</span><b>18 novembre 2026</b></div>
              <div className="agentsidemeta"><span>Poids indicatif</span><b>23 kg</b></div>
              <div className="agentsidemeta"><span>Dernier événement simulé</span><b>{STAGES[state.tracking].title}</b></div>
              <h3 style={{ margin: "22px 0 12px" }}>Mettre à jour le statut</h3>
              <div className="field">
                <label htmlFor="agent-stage" className="sr-only">
                  Étape du bagage
                </label>
                <Select
                  inputId="agent-stage"
                  options={STAGES.map((st, i) => ({ value: String(i), label: `${i + 1}. ${st.title}` }))}
                  value={String(agentStage ?? state.tracking)}
                  onChange={(v) => setAgentStage(Number(v))}
                />
              </div>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 14 }}>
                <button
                  className="btn dark"
                  onClick={() => update({ tracking: agentStage ?? state.tracking })}
                >
                  Enregistrer l'étape
                </button>
                <button
                  className="btn outline"
                  onClick={() => {
                    setAgentStage(null);
                    update({ tracking: 0 });
                  }}
                >
                  Réinitialiser
                </button>
              </div>
              <div className="notice blue" style={{ marginTop: 24 }}>
                Le statut est partagé avec l'application et la page de suivi dans cette démonstration locale.
              </div>
            </div>
          </div>
        </div>
      </>
    );
  };

// --- Rendu racine d origine (3 conteneurs, bascule par state.mode) ---
  return (
    <>
      
      <div id="siteRoot" className={state.mode !== "site" ? "hide" : ""}>
        {renderSite()}
      </div>
      <div id="appRoot" className={state.mode !== "app" ? "hide" : ""}>
        {renderApp()}
      </div>
      <div id="agentRoot" className={state.mode !== "agent" ? "hide" : ""}>
        {renderAgent()}
      </div>
    </>
  );
