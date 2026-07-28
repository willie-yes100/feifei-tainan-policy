import type { Policy } from "../types/policy";

export function PolicyStats({ policy }: { policy: Policy }) {
  return (
    <section className="policyStats" aria-labelledby="stats-title">
      <div className="subsectionHeading">
        <span>KEY NUMBERS</span>
        <h3 id="stats-title">政策關鍵數字</h3>
      </div>
      <div className="statsGrid">
        {policy.stats.map((stat) => (
          <article key={`${policy.id}-${stat.value}-${stat.label}`}>
            <strong>{stat.value}</strong>
            <p>{stat.label}</p>
            {stat.note ? <small>{stat.note}</small> : null}
          </article>
        ))}
      </div>
    </section>
  );
}
