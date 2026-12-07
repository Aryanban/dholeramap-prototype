"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SearchHero() {
  const router = useRouter();
  const [survey, setSurvey] = useState("12");
  const [village, setVillage] = useState("Alpha");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await fetch(`/api/search?village=${encodeURIComponent(village)}&survey=${encodeURIComponent(survey)}`);
    const body = await res.json();
    setBusy(false);
    if (!res.ok) return setError(body.error);
    router.push(`/plot/${body.id}`);
  }

  return (
    <form onSubmit={onSubmit}>
      <h1>
        Show me survey{" "}
        <input className="hero-field" aria-label="Survey number" inputMode="numeric" value={survey} onChange={(e) => setSurvey(e.target.value)} />
        <br />
        in{" "}
        <input className="hero-field wide" aria-label="Village" value={village} onChange={(e) => setVillage(e.target.value)} />
      </h1>
      <p style={{ margin: "28px 0 0" }}>
        <button className="btn btn-primary" type="submit" disabled={busy}>
          {busy ? "Searching…" : "Find this plot"}
        </button>
      </p>
      {error && <p role="alert" style={{ color: "#b42318", margin: "12px 0 0" }}>{error}</p>}
    </form>
  );
}
