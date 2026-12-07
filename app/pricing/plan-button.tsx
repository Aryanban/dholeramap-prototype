"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { PlanId } from "@/lib/demo-data";

export default function PlanButton({ plan, active }: { plan: PlanId; active: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  if (active) return <span className="badge">Your plan</span>;

  async function choose() {
    setBusy(true);
    await fetch("/api/checkout", {
      method: plan === "free" ? "DELETE" : "POST",
      headers: { "Content-Type": "application/json" },
      body: plan === "free" ? undefined : JSON.stringify({ plan }),
    });
    setBusy(false);
    router.refresh();
  }

  return (
    <button className="btn btn-primary" onClick={choose} disabled={busy}>
      {busy ? "Processing…" : plan === "free" ? "Switch to free" : "Choose plan (demo)"}
    </button>
  );
}
