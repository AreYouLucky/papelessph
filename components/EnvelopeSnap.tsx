/** The push button that closes the plastic envelope. `half` is the socket or the cap. */
export function EnvelopeSnap({ half }: { half: "cap" | "socket" }) {
  return (
    <svg viewBox="0 0 64 64" className="env-snap" aria-hidden>
      <circle cx="32" cy="34" r="29" fill="#0b2f20" opacity="0.25" />
      <circle cx="32" cy="32" r="29" fill="#1f6b4c" />
      <circle cx="32" cy="32" r="20" fill={half === "cap" ? "#3c9470" : "#154a35"} />
      {half === "cap" ? (
        <path d="M19 27a14 14 0 0 1 11-9" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      ) : (
        <circle cx="32" cy="32" r="9" fill="#3c9470" />
      )}
    </svg>
  );
}
