import { Suspense } from "react";
import { LibraryView } from "@/components/library";
import { Spinner } from "@/components/ui";

export default function LibraryPage() {
  return (
    <Suspense fallback={<div className="flex justify-center py-20"><Spinner /></div>}>
      <LibraryView />
    </Suspense>
  );
}
