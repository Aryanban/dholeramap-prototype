import { NextResponse } from "next/server";
import { findPlot, VILLAGES } from "@/lib/demo-data";

export function GET(req: Request) {
  const url = new URL(req.url);
  const village = url.searchParams.get("village") ?? "";
  const survey = Number(url.searchParams.get("survey"));
  if (!village || !Number.isInteger(survey)) {
    return NextResponse.json({ error: "Enter a village and a survey number." }, { status: 400 });
  }
  const plot = findPlot(village, survey);
  if (!plot) {
    return NextResponse.json(
      { error: `No demo plot found. Try a survey from 1 to 40 in ${VILLAGES.join(", ")}.` },
      { status: 404 },
    );
  }
  return NextResponse.json({ id: plot.id });
}
