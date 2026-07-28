import { assetUrl } from "../data/assets";
import { ImageWithFallback } from "./ImageWithFallback";

export function Footer() {
  return (
    <footer className="siteFooter">
      <div className="footerBrand">
        <ImageWithFallback
          src={assetUrl("assets/images/hero/feifei-brand.webp")}
          alt="妃妃市長接棒台南識別"
          fallbackLabel="妃"
        />
        <div>
          <strong>妃妃市長 8 大政策・接棒台南</strong>
          <span>8 大政策，從點線面串聯一個大台南</span>
        </div>
      </div>
      <div className="footerLinks">
        <a href="#top">回到首頁</a>
        <a href="#policy-viewer">政策影片</a>
        <a href="#policy-map">政策地圖</a>
        <a href="#archive">政策資料室</a>
      </div>
      <p>
        本站為政策影音展示網站。政策內容、數字與執行期程以正式核定文件為準。
        <br />
        © 2026 妃妃市長政策網站
      </p>
    </footer>
  );
}
