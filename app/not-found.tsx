import type { Metadata } from "next";
import Link from "next/link";
import { Mascot } from "@/components/Mascot";

export const metadata: Metadata = { title: "Hindi nahanap" };

export default function NotFound() {
  return (
    <div className="my-auto text-center">
      <Mascot pose="oops" className="mx-auto w-44" />
      <h1 className="mt-3 text-4xl font-extrabold">Ay, nawawala ang papel na &apos;to.</h1>
      <p className="mt-2 text-lg">Baka nasa listahan ang hinahanap mo.</p>
      <Link href="/papers" className="btn btn-primary mt-5">
        Tingnan lahat ng papel
      </Link>
    </div>
  );
}
