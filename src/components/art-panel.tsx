import { cn } from "@/lib/utils";

type Variant =
  | "courtyard"
  | "balcony"
  | "coast"
  | "roofline"
  | "lemon"
  | "paving"
  | "sage";

const gradients: Record<Variant, string> = {
  courtyard:
    "radial-gradient(120% 100% at 15% 10%, #e7d9b8 0%, #d9b988 32%, #c9762e 78%, #a9611f 100%)",
  balcony:
    "radial-gradient(120% 100% at 85% 0%, #f1e6cd 0%, #e0c093 28%, #c9762e 70%, #8f5019 100%)",
  coast:
    "linear-gradient(165deg, #eef0e4 0%, #c9d2b9 30%, #7a8b6f 68%, #4f5c47 100%)",
  roofline:
    "linear-gradient(160deg, #f6ede0 0%, #e3b98a 35%, #c9762e 75%, #7a4419 100%)",
  lemon:
    "radial-gradient(110% 90% at 20% 90%, #eef0da 0%, #d7dcb3 30%, #7a8b6f 72%, #4f5c47 100%)",
  paving:
    "linear-gradient(155deg, #efe6d2 0%, #d9c9a4 40%, #8a8072 85%, #6b6255 100%)",
  sage: "radial-gradient(130% 100% at 80% 100%, #dfe5d2 0%, #b7c2a3 35%, #7a8b6f 75%, #48533f 100%)",
};

const grainOverlay =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.35'/%3E%3C/svg%3E\")";

function LemonBranchMotif({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M40 360 C 120 300, 140 220, 110 140"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <ellipse
        cx="150"
        cy="160"
        rx="34"
        ry="20"
        transform="rotate(-38 150 160)"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <ellipse
        cx="95"
        cy="205"
        rx="30"
        ry="17"
        transform="rotate(20 95 205)"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <ellipse
        cx="130"
        cy="270"
        rx="32"
        ry="18"
        transform="rotate(-15 130 270)"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="70" cy="110" r="22" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="180" cy="105" r="16" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function BalconyRailMotif({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 200"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <line x1="0" y1="20" x2="400" y2="20" stroke="currentColor" strokeWidth="2" />
      <line x1="0" y1="180" x2="400" y2="180" stroke="currentColor" strokeWidth="2" />
      {Array.from({ length: 14 }).map((_, i) => (
        <line
          key={i}
          x1={20 + i * 28}
          y1="20"
          x2={20 + i * 28}
          y2="180"
          stroke="currentColor"
          strokeWidth="1.4"
        />
      ))}
      {Array.from({ length: 13 }).map((_, i) => (
        <circle
          key={i}
          cx={34 + i * 28}
          cy="100"
          r="5"
          stroke="currentColor"
          strokeWidth="1.4"
        />
      ))}
    </svg>
  );
}

function CoastMotif({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 200"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M0 140 Q 50 120 100 140 T 200 140 T 300 140 T 400 140"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M0 165 Q 50 145 100 165 T 200 165 T 300 165 T 400 165"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M0 190 Q 50 170 100 190 T 200 190 T 300 190 T 400 190"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="330" cy="55" r="26" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function RooflineMotif({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 120"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {Array.from({ length: 10 }).map((_, i) => (
        <path
          key={i}
          d={`M${i * 44} 100 Q ${i * 44 + 22} 40 ${i * 44 + 44} 100`}
          stroke="currentColor"
          strokeWidth="1.6"
        />
      ))}
    </svg>
  );
}

const motifs: Partial<Record<Variant, typeof LemonBranchMotif>> = {
  courtyard: LemonBranchMotif,
  lemon: LemonBranchMotif,
  balcony: BalconyRailMotif,
  coast: CoastMotif,
  roofline: RooflineMotif,
};

export function ArtPanel({
  variant,
  className,
  motifClassName,
  children,
}: {
  variant: Variant;
  className?: string;
  motifClassName?: string;
  children?: React.ReactNode;
}) {
  const Motif = motifs[variant];

  return (
    <div
      className={cn("relative overflow-hidden", className)}
      style={{ backgroundImage: gradients[variant] }}
    >
      <div
        className="pointer-events-none absolute inset-0 mix-blend-overlay opacity-40"
        style={{ backgroundImage: grainOverlay }}
      />
      {Motif && (
        <Motif
          className={cn(
            "pointer-events-none absolute text-limestone/40",
            motifClassName ?? "bottom-0 right-0 h-2/3 w-2/3"
          )}
        />
      )}
      {children}
    </div>
  );
}
