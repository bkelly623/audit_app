import { Suspense } from "react";
import { AuditFlow } from "@/components/AuditFlow";

export default function AuditPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-zinc-950 text-zinc-400">
          Loading...
        </div>
      }
    >
      <AuditFlow />
    </Suspense>
  );
}
