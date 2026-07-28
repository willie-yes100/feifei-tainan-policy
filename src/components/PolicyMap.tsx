import { useEffect, useMemo, useState } from "react";
import { mapLocations } from "../data/mapLocations";
import type { Policy } from "../types/policy";

type PolicyMapProps = {
  policies: Policy[];
  activePolicy: Policy;
  onSelectPolicy: (policyId: string) => void;
};

export function PolicyMap({
  policies,
  activePolicy,
  onSelectPolicy,
}: PolicyMapProps) {
  const firstLocation =
    mapLocations.find((location) =>
      location.policyIds.includes(activePolicy.id),
    ) ?? mapLocations[0];
  const [selectedId, setSelectedId] = useState(firstLocation.id);

  useEffect(() => {
    const next = mapLocations.find((location) =>
      location.policyIds.includes(activePolicy.id),
    );
    if (next) setSelectedId(next.id);
  }, [activePolicy.id]);

  const selected =
    mapLocations.find((location) => location.id === selectedId) ?? firstLocation;
  const selectedPolicies = useMemo(
    () =>
      selected.policyIds
        .map((id) => policies.find((policy) => policy.id === id))
        .filter((policy): policy is Policy => Boolean(policy)),
    [policies, selected],
  );

  return (
    <section className="mapSection" id="policy-map" aria-labelledby="map-title">
      <div className="sectionHeading">
        <p>
          <span>TAINAN POLICY MAP</span>
          從溪北到溪南
        </p>
        <div>
          <h2 id="map-title">政策落地，不只是一個點</h2>
          <p>
            同一個地區可能同時連結科技、產業、生活與交通。點選節點，看見政策如何彼此接力。
          </p>
        </div>
      </div>

      <div className="mapLayout">
        <div className="tainanMap" aria-label="台南政策落地節點示意圖">
          <div className="mapShape" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="mapAxis" aria-hidden="true">
            <span>溪北</span>
            <i />
            <span>溪南</span>
          </div>
          {mapLocations.map((location) => {
            const relevant = location.policyIds.includes(activePolicy.id);
            return (
              <button
                type="button"
                key={location.id}
                className={`${location.id === selected.id ? "isSelected" : ""} ${
                  relevant ? "isRelevant" : ""
                }`}
                style={
                  {
                    "--x": `${location.x}%`,
                    "--y": `${location.y}%`,
                  } as React.CSSProperties
                }
                onClick={() => setSelectedId(location.id)}
                aria-pressed={location.id === selected.id}
                aria-label={`${location.name}，${location.region}`}
              >
                <i aria-hidden="true" />
                <span>{location.name}</span>
              </button>
            );
          })}
        </div>

        <aside className="mapDetails" aria-live="polite">
          <p className="mapRegion">{selected.region}</p>
          <h3>{selected.name}</h3>
          <p>{selected.description}</p>
          <div className="mapPolicyLinks">
            <span>此地連結政策</span>
            {selectedPolicies.map((policy) => (
              <button
                type="button"
                key={policy.id}
                onClick={() => onSelectPolicy(policy.id)}
                className={policy.id === activePolicy.id ? "isActive" : ""}
              >
                <small>{policy.episode}</small>
                {policy.title}
              </button>
            ))}
          </div>
          <small className="mapNote">
            本圖為政策節點示意，非行政區比例或工程定址圖。
          </small>
        </aside>
      </div>
    </section>
  );
}
