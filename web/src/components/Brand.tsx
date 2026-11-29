import Image from "next/image";

// brand-logo.jpg is public/couverture.jpeg cropped tight around the wordmark.
export default function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`brand ${compact ? "compact" : ""}`}>
      <Image src="/brand-logo.jpg" alt="Sky Baggage Signature — Premium Baggage Experience" width={739} height={208} priority />
    </div>
  );
}
