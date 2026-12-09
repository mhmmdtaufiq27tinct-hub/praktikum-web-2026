import type { Metadata } from "next";
import CatalogView from "@/components/CatalogView";

export const metadata: Metadata = {
  title: "Katalog Game",
  description: "Build game terbaru: action RPG, puzzle adventure, strategi, dan lainnya.",
};

export default async function GamePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return <CatalogView kind="game" searchParams={await searchParams} />;
}
