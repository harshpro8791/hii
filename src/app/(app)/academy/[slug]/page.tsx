import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ACADEMIES, academyBySlug } from "@/content/academies";
import { AcademyView } from "@/components/academy";
import { Spinner } from "@/components/ui";

export function generateStaticParams() {
  return ACADEMIES.map((a) => ({ slug: a.slug }));
}

export default async function AcademyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!academyBySlug(slug)) notFound();
  return (
    <Suspense fallback={<div className="flex justify-center py-20"><Spinner /></div>}>
      <AcademyView slug={slug} />
    </Suspense>
  );
}
