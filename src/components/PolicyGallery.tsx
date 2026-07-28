import type { Policy } from "../types/policy";
import { PolicyCard } from "./PolicyCard";

type PolicyGalleryProps = {
  policies: Policy[];
  activeId: string;
  onSelect: (policyId: string) => void;
};

export function PolicyGallery({
  policies,
  activeId,
  onSelect,
}: PolicyGalleryProps) {
  return (
    <div className="missionIndex" id="mission-index">
      <div className="missionIntro">
        <span>08 CITY MISSIONS</span>
        <p>
          <strong>8 個城市任務</strong>
          點選政策，影片與內容會在同一個舞台切換。
        </p>
      </div>
      <div className="policyTabs" aria-label="八大政策選擇">
        {policies.map((policy) => (
          <PolicyCard
            key={policy.id}
            policy={policy}
            active={policy.id === activeId}
            onSelect={onSelect}
          />
        ))}
      </div>
    </div>
  );
}
