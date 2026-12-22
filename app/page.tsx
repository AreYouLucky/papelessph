import type { Viewport } from "next";
import { Welcome } from "@/components/Welcome";

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function Home() {
  return <Welcome />;
}
