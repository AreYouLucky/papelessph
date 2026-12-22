import { EnvelopeSnap } from "./EnvelopeSnap";
import { Mascot, type Pose } from "./Mascot";

/** The plastic envelope with Cody inside. Children go on the white label stuck to its front. */
export function Envelope({
  children,
  wide,
  closing,
  pose,
  labelClassName = "",
  ...rest
}: {
  children: React.ReactNode;
  wide?: boolean;
  closing?: boolean;
  pose?: Pose;
  labelClassName?: string;
  "data-welcome"?: string;
}) {
  return (
    <div className={`env ${wide ? "env-wide" : ""}`} data-closing={closing || undefined} {...rest}>
      <div className="env-flap" aria-hidden>
        <EnvelopeSnap half="cap" />
      </div>
      <div className="env-back" aria-hidden />
      <Mascot pose={pose} className="env-cody" />
      <div className="env-front" aria-hidden />
      <EnvelopeSnap half="socket" />
      <div className={`env-label ${labelClassName}`}>{children}</div>
    </div>
  );
}
