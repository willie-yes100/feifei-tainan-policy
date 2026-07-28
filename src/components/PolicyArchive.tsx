import { sources } from "../data/sources";
import type { Policy } from "../types/policy";

export function PolicyArchive({ activePolicy }: { activePolicy: Policy }) {
  const activeSources = sources.filter((source) =>
    activePolicy.sources.includes(source.id),
  );

  return (
    <section className="archiveSection" id="archive" aria-labelledby="archive-title">
      <div className="sectionHeading archiveHeading">
        <p>
          <span>POLICY ARCHIVE</span>
          可追溯、可替換、持續更新
        </p>
        <div>
          <h2 id="archive-title">政策資料室</h2>
          <p>
            所有政策資料都集中管理。未來更新文案、影片、來源或白皮書，不需要重做網站版面。
          </p>
        </div>
      </div>

      <div className="archiveGrid">
        <article className="sourcePanel">
          <div className="archiveLabel">
            <span>目前檢視</span>
            <strong>
              {activePolicy.episode}・{activePolicy.title}
            </strong>
          </div>
          {activeSources.map((source) => (
            <div className="sourceItem" key={source.id}>
              <span className={`sourceStatus ${source.status}`}>
                {source.status === "pending" ? "待核定" : "政策資料"}
              </span>
              <div>
                <h3>{source.title}</h3>
                <p>{source.description}</p>
                {source.url ? (
                  <a href={source.url} target="_blank" rel="noreferrer">
                    開啟來源
                  </a>
                ) : (
                  <small>完整公開連結將隨正式政策文件補上</small>
                )}
              </div>
            </div>
          ))}
        </article>

        <article className="updatePanel">
          <span>UPDATE LOG</span>
          <h3>資料更新狀態</h3>
          <dl>
            <div>
              <dt>影片已上線</dt>
              <dd>科技・農漁牧・姐姐</dd>
            </div>
            <div>
              <dt>政策預告</dt>
              <dd>觀光・文化・美食・福利・交通</dd>
            </div>
            <div>
              <dt>目前版本</dt>
              <dd>Public v1</dd>
            </div>
            <div>
              <dt>最後更新</dt>
              <dd>
                <time dateTime="2026-07-27">2026.07.27</time>
              </dd>
            </div>
          </dl>
        </article>
      </div>
    </section>
  );
}
