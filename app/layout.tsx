import type { Metadata, Viewport } from "next";
import { Baloo_2, Nunito } from "next/font/google";
import Link from "next/link";
import { ReminderWatcher } from "@/components/ReminderWatcher";
import "./globals.css";

const baloo = Baloo_2({ variable: "--font-baloo", subsets: ["latin"] });
const nunito = Nunito({ variable: "--font-nunito", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "PapelessPH: government papers, less stress", template: "%s | PapelessPH" },
  description:
    "Checklists ng requirements para sa passport, NBI, PSA, National ID at iba pang government papers sa Pilipinas, may kasamang reminders.",
};

export const viewport: Viewport = { themeColor: "#cfeedd" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fil" className={`${baloo.variable} ${nunito.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <header className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-4 py-4">
          <Link href="/" className="font-display text-2xl font-extrabold">
            Papeless<span className="text-leaf">PH</span>
          </Link>
          <nav className="flex gap-1 font-extrabold">
            <Link href="/papers" className="flex min-h-11 items-center rounded-full px-3 hover:bg-paper">
              Papers
            </Link>
            <Link href="/reminders" className="flex min-h-11 items-center rounded-full px-3 hover:bg-paper">
              Reminders
            </Link>
          </nav>
        </header>
        <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 pb-12">{children}</main>
        <footer className="mx-auto w-full max-w-5xl px-4 pb-6 text-sm">
          Hindi kami government website. Guide lang ito, kaya i-confirm muna sa ahensya bago pumunta.
        </footer>
        <ReminderWatcher />
      </body>
    </html>
  );
}
