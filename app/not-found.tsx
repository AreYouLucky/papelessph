import type { Metadata } from "next";
import Link from "next/link";
import { Envelope } from "@/components/Envelope";

export const metadata: Metadata = { title: "Hindi nahanap" };

export default function NotFound() {
  return (
    <Envelope pose="oops">
      <h1>Ay, nawawala ang papel na &apos;to.</h1>
      <p className="mt-3 text-lg">Baka nasa listahan ang hinahanap mo.</p>
      <Link href="/papers" className="btn btn-primary mt-5 w-full sm:w-auto">
        Tingnan lahat ng papel
      </Link>
    </Envelope>
  );
}
