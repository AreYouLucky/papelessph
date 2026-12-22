export type Pose = "wave" | "happy" | "alert" | "oops";

const INK = "#46302b";

function Limb({ d, className }: { d: string; className?: string }) {
  return (
    <g className={className} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={INK} strokeWidth="21" />
      <path d={d} stroke="#fffaf0" strokeWidth="13" />
    </g>
  );
}

/** Cody, the PapelessPH paper buddy. */
export function Mascot({ pose = "wave", className }: { pose?: Pose; className?: string }) {
  const happy = pose === "happy";
  return (
    <svg viewBox="0 0 260 270" className={`cody ${className ?? ""}`} role="img" aria-label="Cody, ang paper buddy">
      <ellipse cx="128" cy="257" rx="66" ry="8" fill={INK} opacity="0.14" />

      <Limb d="M104 208 V240" />
      <Limb d="M152 208 V240" />
      <g fill="#ffb48f" stroke={INK} strokeWidth="4">
        <path d="M80 254 q0 -19 21 -19 q17 0 17 19 z" strokeLinejoin="round" />
        <path d="M138 254 q0 -19 17 -19 q21 0 21 19 z" strokeLinejoin="round" />
      </g>

      <g className="bob">
        {happy ? (
          <Limb d="M60 142 Q34 122 32 92" />
        ) : (
          <Limb d="M60 146 Q34 158 38 182" />
        )}
        {pose === "alert" ? (
          <>
            <Limb d="M196 142 Q222 126 222 100" />
            <g className="bell">
              <path
                d="M222 42 q-20 2 -20 26 q0 16 -8 22 h56 q-8 -6 -8 -22 q0 -24 -20 -26 z"
                fill="#ffe59a"
                stroke={INK}
                strokeWidth="4"
                strokeLinejoin="round"
              />
              <circle cx="222" cy="96" r="6" fill={INK} />
            </g>
          </>
        ) : pose === "oops" ? (
          <Limb d="M196 146 Q222 158 218 182" />
        ) : (
          <Limb className={pose === "wave" ? "arm-wave" : undefined} d="M196 142 Q224 122 226 90" />
        )}

        {/* Body with a folded corner */}
        <path
          d="M82 34 H160 L202 76 V188 Q202 218 172 218 H84 Q54 218 54 188 V62 Q54 34 82 34 Z"
          fill="#fffaf0"
          stroke={INK}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path
          d="M160 34 V62 Q160 76 174 76 H202 Z"
          fill="#8fd4b3"
          stroke={INK}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <g stroke="#ead9c3" strokeWidth="6" strokeLinecap="round">
          <path d="M80 62 H132" />
          <path d="M80 178 H176" />
          <path d="M80 196 H146" />
        </g>

        {/* Face */}
        {happy ? (
          <g fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round">
            <path d="M88 118 q10 -13 20 0" />
            <path d="M148 118 q10 -13 20 0" />
          </g>
        ) : (
          <g className="eyes">
            <ellipse cx="98" cy="114" rx="9" ry="12" fill={INK} />
            <ellipse cx="158" cy="114" rx="9" ry="12" fill={INK} />
            <circle cx="101" cy="109" r="3.6" fill="#fff" />
            <circle cx="161" cy="109" r="3.6" fill="#fff" />
          </g>
        )}
        <ellipse cx="80" cy="136" rx="12" ry="7.5" fill="#ffb48f" />
        <ellipse cx="176" cy="136" rx="12" ry="7.5" fill="#ffb48f" />
        {pose === "oops" ? (
          <path d="M117 145 q11 -11 22 0" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        ) : (
          <path
            d="M113 132 h30 q-1 22 -15 22 q-14 0 -15 -22 z"
            fill="#b3333f"
            stroke={INK}
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
        )}
      </g>
    </svg>
  );
}
