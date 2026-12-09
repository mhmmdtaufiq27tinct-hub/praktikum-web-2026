import type { Metadata } from "next";
import CatalogView from "@/components/CatalogView";

export const metadata: Metadata = {
  title: "Katalog Light Novel",
  description: "Light novel dan novel dalam format PDF serta EPUB.",
};

export default async function LightNovelPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return <CatalogView kind="lightnovel" searchParams={await searchParams} />;
}
