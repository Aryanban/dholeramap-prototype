import SearchHero from "./search-hero";

const steps = [
  { t: "Search a plot", d: "Type a village and a survey or plot number." },
  { t: "See the plot on the plan", d: "The plot is shown on the official town plan, with its zoning and roads." },
  { t: "Get the report", d: "A plot report lists usable area, zoning, title and NA status." },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <SearchHero />
          <p>Land due diligence for Dholera SIR. This showcase runs on made-up demo data: try villages Alpha, Bravo or Charlie, surveys 1 to 40.</p>
          <div className="pill-row">
            <span className="pill">Survey number</span>
            <span className="pill">Final plot</span>
            <span className="pill">Village</span>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <h2>How it works</h2>
          <div className="grid3">
            {steps.map((s) => (
              <div className="card" key={s.t}>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
