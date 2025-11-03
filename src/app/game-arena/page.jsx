import Link from "next/link";
import ArenaClient from "./ArenaClient";
export const metadata = {
  title: "Gaming Arena - AI & I",
  description: "Play, learn, and level up your AI skills.",
};

export default function GamingArenaPage() {
  return <ArenaClient />;
}