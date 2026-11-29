// shortcut: badges are not links yet, add the store URLs (href) once the app listings are public.
export function StoreBadges() {
  return (
    <div className="store-badges">
      <div className="store-badge">
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
          <path d="M4 3.5v17l9.2-8.5L4 3.5Z" fill="#34a853" />
          <path d="M4 3.5 16.4 9 13.2 12 4 3.5Z" fill="#4285f4" />
          <path d="M4 20.5 16.4 15 13.2 12 4 20.5Z" fill="#ea4335" />
          <path d="M16.4 9 20 11.1c.8.5.8 1.3 0 1.8L16.4 15 13.2 12l3.2-3Z" fill="#fbbc04" />
        </svg>
        <span>
          <small>Disponible sur</small>
          <b>Google Play</b>
        </span>
      </div>
      <div className="store-badge">
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9-.7 0-1.8-.9-3-.8-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2.1-1.1 2.8-2.3.9-1.3 1.3-2.6 1.3-2.6s-2.5-1-2.5-3.8ZM14.1 5.8c.6-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.4-.6.7-1.1 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.3Z"
          />
        </svg>
        <span>
          <small>Télécharger sur</small>
          <b>App Store</b>
        </span>
      </div>
    </div>
  );
}
