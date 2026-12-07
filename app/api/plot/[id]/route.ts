import { NextResponse } from "next/server";
import { getPlot, usableArea } from "@/lib/demo-data";
import { currentPlan } from "@/lib/plan";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const plot = getPlot((await params).id);
  if (!plot) return NextResponse.json({ error: "Plot not found." }, { status: 404 });
  const plan = await currentPlan();
  const { owner, naStatus, courtCases, ...open } = plot;
  return NextResponse.json({
    plan,
    plot: { ...open, usableAreaM2: usableArea(plot) },
    locked: plan === "free" ? ["owner", "naStatus", "courtCases"] : [],
    ...(plan === "free" ? {} : { records: { owner, naStatus, courtCases } }),
  });
}
