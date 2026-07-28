import type { Policy } from "../types/policy";

type PolicyCardProps = {
  policy: Policy;
  active: boolean;
  onSelect: (policyId: string) => void;
};

export function PolicyCard({ policy, active, onSelect }: PolicyCardProps) {
  return (
    <button
      className={`policyTab ${active ? "isActive" : ""}`}
      type="button"
      onClick={() => onSelect(policy.id)}
      aria-pressed={active}
      aria-label={`選擇${policy.title}${policy.videoUrl ? "，影片已上線" : "，政策預告"}`}
      style={
        {
          "--tab-color": policy.themeColor,
          "--tab-accent": policy.accentColor,
        } as React.CSSProperties
      }
    >
      <span className="policyEpisode">{policy.episode}</span>
      <strong>{policy.shortTitle}</strong>
      <i className={policy.videoUrl ? "online" : ""} aria-hidden="true" />
    </button>
  );
}
