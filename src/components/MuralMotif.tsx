// Trazo lineal simple inspirado en las flores de hibisco de los murales
// pintados a mano del hotel. Un solo color (currentColor), pensado como
// acento puntual — no como ilustración protagonista.
export function MuralMotif({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M32 54c0-10 0-18 0-28" />
      <path d="M32 26c-6-4-9-11-6-18 7 1 11 7 10 14" />
      <path d="M32 26c6-4 9-11 6-18-7 1-11 7-10 14" />
      <path d="M20 40c-4-3-5-8-2-12 5 1 8 6 6 11" />
      <path d="M44 40c4-3 5-8 2-12-5 1-8 6-6 11" />
    </svg>
  );
}
