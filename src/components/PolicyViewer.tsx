import { useRef } from "react";
import type { Policy } from "../types/policy";
import { PolicyActions } from "./PolicyActions";
import { PolicyGallery } from "./PolicyGallery";
import { PolicyStats } from "./PolicyStats";
import { VideoPlayer } from "./VideoPlayer";

type PolicyViewerProps = {
  policies: Policy[];
  activePolicy: Policy;
  onSelect: (policyId: string) => void;
};

export function PolicyViewer({
  policies,
  activePolicy,
  onSelect,
}: PolicyViewerProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const currentIndex = policies.findIndex((policy) => policy.id === activePolicy.id);
  const previous = policies[(currentIndex - 1 + policies.length) % policies.length];
  const next = policies[(currentIndex + 1) % policies.length];

  const selectAndStay = (policyId: string) => {
    onSelect(policyId);
    window.setTimeout(() => {
      sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 20);
  };

  return (
    <section
      className="policyViewer"
      id="policy-viewer"
      ref={sectionRef}
      style={
        {
          "--policy-color": activePolicy.themeColor,
          "--policy-accent": activePolicy.accentColor,
        } as React.CSSProperties
      }
    >
      <PolicyGallery
        policies={policies}
        activeId={activePolicy.id}
        onSelect={onSelect}
      />

      <div className="viewerHeading">
        <div className="viewerEpisode">
          <span>{activePolicy.episode}</span>
          <i aria-hidden="true" />
          <small>{activePolicy.englishTitle}</small>
        </div>
        <div>
          <p>{activePolicy.hook}</p>
          <h2>{activePolicy.title}</h2>
        </div>
        <span className={`contentBadge ${activePolicy.contentStatus}`}>
          {activePolicy.contentStatus === "published" ? "影片已上線" : "政策預告"}
        </span>
      </div>

      <div className="viewerStage">
        <div className="videoColumn">
          <VideoPlayer policy={activePolicy} />
        </div>
        <aside className="policySummary" aria-live="polite">
          <span className="summaryLabel">CORE IDEA</span>
          <h3>{activePolicy.headline}</h3>
          <p>{activePolicy.description}</p>
          <ul>
            {activePolicy.actions.slice(0, 3).map((action) => (
              <li key={action.title}>{action.title}</li>
            ))}
          </ul>
          <p className="updateDate">
            資料更新：<time dateTime={activePolicy.updatedAt}>{activePolicy.updatedAt}</time>
          </p>
        </aside>
      </div>

      <PolicyStats policy={activePolicy} />
      <PolicyActions policy={activePolicy} />

      <nav className="episodeNav" aria-label="上一集與下一集">
        <button type="button" onClick={() => selectAndStay(previous.id)}>
          <span>← PREVIOUS</span>
          <strong>
            {previous.episode}・{previous.shortTitle}
          </strong>
        </button>
        <button type="button" onClick={() => selectAndStay(next.id)}>
          <span>NEXT →</span>
          <strong>
            {next.episode}・{next.shortTitle}
          </strong>
        </button>
      </nav>
    </section>
  );
}
