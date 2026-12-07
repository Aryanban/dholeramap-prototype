import { cookies } from "next/headers";
import { PLANS, type PlanId } from "./demo-data";

export async function currentPlan(): Promise<PlanId> {
  const v = (await cookies()).get("demo_plan")?.value;
  return v && v in PLANS ? (v as PlanId) : "free";
}
