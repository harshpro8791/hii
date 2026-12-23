import { Suspense } from "react";
import { MeditationView } from "@/components/meditation";
import { Spinner } from "@/components/ui";

export default function MeditationPage() {
  return (
    <Suspense fallback={<div className="flex justify-center py-20"><Spinner /></div>}>
      <MeditationView />
    </Suspense>
  );
}
