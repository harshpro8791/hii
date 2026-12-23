import { Suspense } from "react";
import { ChessView } from "@/components/chess-view";
import { Spinner } from "@/components/ui";

export default function ChessPage() {
  return (
    <Suspense fallback={<div className="flex justify-center py-20"><Spinner /></div>}>
      <ChessView />
    </Suspense>
  );
}
