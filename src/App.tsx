import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { PolicyArchive } from "./components/PolicyArchive";
import { PolicyMap } from "./components/PolicyMap";
import { PolicyViewer } from "./components/PolicyViewer";
import { ShareButtons } from "./components/ShareButtons";
import { WhitePaper } from "./components/WhitePaper";
import { getPolicyById, policies } from "./data/policies";
import { usePolicyHash } from "./hooks/usePolicyHash";

function App() {
  const { policyId, selectPolicy } = usePolicyHash();
  const activePolicy = getPolicyById(policyId);

  const selectFromMap = (nextId: string) => {
    selectPolicy(nextId);
    window.setTimeout(() => {
      document
        .getElementById("policy-viewer")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 20);
  };

  return (
    <>
      <a className="skipLink" href="#main-content">
        跳到主要內容
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <PolicyViewer
          policies={policies}
          activePolicy={activePolicy}
          onSelect={selectPolicy}
        />
        <PolicyMap
          policies={policies}
          activePolicy={activePolicy}
          onSelectPolicy={selectFromMap}
        />
        <PolicyArchive activePolicy={activePolicy} />
        <section className="oneTainan" aria-labelledby="one-tainan-title">
          <span aria-hidden="true">一</span>
          <div>
            <p>ONE TAINAN</p>
            <h2 id="one-tainan-title">一個大台南，不讓任何地方只是地圖邊緣</h2>
            <p>
              科技帶動產業，交通縮短距離；文化與美食讓城市被看見，福利與親子政策讓每個家庭都能安心生活。8
              大政策不是八條平行線，而是同一座城市前進的八種力量。
            </p>
          </div>
          <a href="#policy-map">看政策如何落地 →</a>
        </section>
        <WhitePaper />
        <ShareButtons policy={activePolicy} />
      </main>
      <Footer />
    </>
  );
}

export default App;
