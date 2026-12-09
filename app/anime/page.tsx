import type { Metadata } from "next";
import CatalogView from "@/components/CatalogView";

export const metadata: Metadata = {
  title: "Katalog Anime",
  description:
    "Anime ongoing, batch lengkap, dan movie dari koleksi lokal dengan subtitle Indonesia.",
};

export default async function AnimePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return <CatalogView kind="anime" searchParams={await searchParams} />;
}
