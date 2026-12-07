import { NextResponse } from "next/server";
import { PLANS } from "@/lib/demo-data";

// Demo checkout: no payment is taken. It records the chosen plan in a cookie.
export async function POST(req: Request) {
  const { plan } = (await req.json().catch(() => ({}))) as { plan?: string };
  if (!plan || !(plan in PLANS)) {
    return NextResponse.json({ error: "Unknown plan." }, { status: 400 });
  }
  const res = NextResponse.json({ ok: true, orderId: `demo_${Date.now().toString(36)}`, plan });
  res.cookies.set("demo_plan", plan, { httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 });
  return res;
}

export function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete("demo_plan");
  return res;
}
