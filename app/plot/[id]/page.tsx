import Link from "next/link";
import { notFound } from "next/navigation";
import { getPlot, PLANS, usableArea } from "@/lib/demo-data";
import { currentPlan } from "@/lib/plan";

export default async function PlotPage({ params }: { params: Promise<{ id: string }> }) {
  const plot = getPlot((await params).id);
  if (!plot) notFound();
  const plan = await currentPlan();
  const paid = plan !== "free";

  const rows: [string, string][] = [
    ["Village", plot.village],
    ["Survey number", String(plot.survey)],
    ["Final plot", plot.finalPlot],
    ["Town plan", plot.scheme],
    ["Plot area", `${plot.areaM2.toLocaleString("en-IN")} m²`],
    ["Usable area (demo rate)", `${usableArea(plot).toLocaleString("en-IN")} m²`],
    ["Road width", `${plot.roadM} m`],
    ["Zoning", plot.zone],
  ];
  const locked: [string, string][] = [
    ["Owner", plot.owner],
    ["NA status", plot.naStatus],
    ["Court cases", plot.courtCases ? `${plot.courtCases} on record` : "None on record"],
  ];

  return (
    <div className="wrap report">
      <div>
        <div className="crumb">
          <Link href="/">Home</Link> / {plot.village} / Survey {plot.survey}
        </div>
        <span className="badge">Demo data · {PLANS[plan].name}</span>
        <h1 style={{ marginTop: 12 }}>
          Survey {plot.survey}, {plot.village}
        </h1>
        <div className="rows">
          {[...rows, ...locked.map(([k, v]) => [k, paid ? v : ""] as [string, string])].map(([k, v]) => (
            <div className="row" key={k}>
              <span>{k}</span>
              {v ? <span>{v}</span> : <span className="locked">Unlock with a plan</span>}
            </div>
          ))}
        </div>
        {!paid && (
          <p style={{ marginTop: 28 }}>
            <Link className="btn btn-primary" href="/pricing">
              Unlock owner and title
            </Link>
          </p>
        )}
      </div>
      <div className="placeholder">
        Map view
        <br />
        Not included in this showcase. See dholeramap.com.
      </div>
    </div>
  );
}
