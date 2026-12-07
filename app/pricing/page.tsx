import { PLANS, type PlanId } from "@/lib/demo-data";
import { currentPlan } from "@/lib/plan";
import PlanButton from "./plan-button";

const features: Record<PlanId, string[]> = {
  free: ["Search any demo plot", "Plot, zoning and road details"],
  investor: ["Everything in Free", "Owner, NA status and court cases", "Saved plots"],
  dealer: ["Everything in Investor Pro", "Client-ready reports", "Listing tools"],
};

export default async function Pricing() {
  const plan = await currentPlan();
  return (
    <div className="wrap" style={{ paddingTop: 56 }}>
      <h1 style={{ fontSize: 44 }}>Plans and pricing</h1>
      <p style={{ color: "var(--muted)" }}>Demo checkout: no payment is taken. Your plan is kept for one day in this browser.</p>
      <div className="plans">
        {(Object.keys(PLANS) as PlanId[]).map((id) => (
          <div className="card plan" key={id}>
            <h3>{PLANS[id].name}</h3>
            <div className="price">
              ₹{PLANS[id].price.toLocaleString("en-IN")} <small>{PLANS[id].unit}</small>
            </div>
            <ul>
              {features[id].map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            <PlanButton plan={id} active={plan === id} />
          </div>
        ))}
      </div>
    </div>
  );
}
