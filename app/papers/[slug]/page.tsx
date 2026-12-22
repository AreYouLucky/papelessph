import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Checklist } from "@/components/Checklist";
import { getPaper, papers } from "@/data/papers";

export function generateStaticParams() {
  return papers.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/papers/[slug]">): Promise<Metadata> {
  const paper = getPaper((await params).slug);
  if (!paper) return { title: "Hindi nahanap" };
  return {
    title: `${paper.name} requirements`,
    description: `Checklist ng requirements, steps at fees para sa ${paper.name} (${paper.agency}).`,
  };
}

export default async function PaperPage({ params }: PageProps<"/papers/[slug]">) {
  const paper = getPaper((await params).slug);
  if (!paper) notFound();
  return <Checklist key={paper.slug} paper={paper} />;
}
