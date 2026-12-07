// Synthetic demo data. Every village, plot and number here is made up and
// generated from a fixed seed. Nothing comes from real land records.

export type Plot = {
  id: string;
  village: string;
  survey: number;
  finalPlot: string;
  scheme: string;
  areaM2: number;
  roadM: number;
  zone: string;
  owner: string;
  naStatus: "Converted" | "Pending" | "Agricultural";
  courtCases: number;
};

export const VILLAGES = ["Alpha", "Bravo", "Charlie"] as const;
const ZONES = ["Residential", "Commercial", "Industrial", "Mixed use"];
const ROADS = [12, 18, 25, 36, 55];
const NA = ["Converted", "Pending", "Agricultural"] as const;

function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

function build(): Plot[] {
  const r = rng(42);
  const out: Plot[] = [];
  VILLAGES.forEach((village, v) => {
    for (let survey = 1; survey <= 40; survey++) {
      const pick = <T,>(a: readonly T[]) => a[Math.floor(r() * a.length)];
      out.push({
        id: `${village.toLowerCase()}-${survey}`,
        village,
        survey,
        finalPlot: `${String.fromCharCode(65 + v)}-${100 + survey}`,
        scheme: `Demo TP ${v + 1}`,
        areaM2: Math.round(800 + r() * 9000),
        roadM: pick(ROADS),
        zone: pick(ZONES),
        owner: `Demo Owner ${survey}`,
        naStatus: pick(NA),
        courtCases: r() < 0.15 ? 1 : 0,
      });
    }
  });
  return out;
}

export const PLOTS = build();

export function findPlot(village: string, survey: number) {
  return PLOTS.find((p) => p.village.toLowerCase() === village.trim().toLowerCase() && p.survey === survey);
}

export function getPlot(id: string) {
  return PLOTS.find((p) => p.id === id);
}

/** Usable area after the town-plan deduction, using a flat demo rate. */
export function usableArea(p: Plot) {
  return Math.round(p.areaM2 * 0.6);
}

export const PLANS = {
  free: { name: "Free day", price: 0, unit: "one day" },
  investor: { name: "Investor Pro", price: 900, unit: "a month" },
  dealer: { name: "Dealer Pro", price: 1800, unit: "a month" },
} as const;
export type PlanId = keyof typeof PLANS;
