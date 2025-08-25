
import { notFound } from "next/navigation";
import { getItemBySlug, items } from "@/app/lib/dashboard-items";
import type { Metadata } from "next";

type PageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return items.map((i) => ({ slug: i.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const item = getItemBySlug(params.slug);
  return {
    title: item ? `${item.title} — Dashboard` : "Item not found",
  };
}

export default function ItemDetailPage({ params }: PageProps) {
  const item = getItemBySlug(params.slug);
  if (!item) return notFound();

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">{item.title}</h1>
      <p className="text-gray-700">{item.intro}</p>

      <div className="rounded-lg bg-white p-4 shadow">
        <h2 className="text-xl font-semibold mb-2">Details</h2>
        <p className="leading-7">{item.details}</p>
      </div>
    </div>
  );
}


