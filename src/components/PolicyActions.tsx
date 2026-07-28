import type { Policy } from "../types/policy";

export function PolicyActions({ policy }: { policy: Policy }) {
  return (
    <section className="policyActions" aria-labelledby="actions-title">
      <div className="subsectionHeading">
        <span>CITY ACTIONS</span>
        <h3 id="actions-title">具體市政行動</h3>
      </div>
      <ol>
        {policy.actions.map((action, index) => (
          <li key={`${policy.id}-${action.title}`}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <div>
              <strong>{action.title}</strong>
              <p>{action.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
