import type { Metadata } from "next";
import { PaperPicker } from "@/components/PaperPicker";
import { papers } from "@/data/papers";

export const metadata: Metadata = {
  title: "Pumili ng papel",
  description: `Requirements ng ${papers.length} common government papers sa Pilipinas.`,
};

export default function PapersPage() {
  return <PaperPicker />;
}
