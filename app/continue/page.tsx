import type { Metadata } from "next";
import { ContinueList } from "@/components/ContinueList";

export const metadata: Metadata = { title: "Continue" };

export default function ContinuePage() {
  return <ContinueList />;
}
