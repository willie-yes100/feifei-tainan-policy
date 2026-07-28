import { assetUrl } from "../data/assets";
import { ImageWithFallback } from "./ImageWithFallback";

const navItems = [
  { href: "#policy-viewer", label: "政策影片" },
  { href: "#policy-map", label: "落地地圖" },
  { href: "#archive", label: "資料室" },
];

export function Header() {
  return (
    <header className="siteHeader">
      <a className="brandLink" href="#top" aria-label="回到妃妃市長政策網站首頁">
        <ImageWithFallback
          src={assetUrl("assets/images/hero/feifei-brand.webp")}
          alt="妃妃市長接棒台南識別"
          fallbackLabel="妃"
          loading="eager"
        />
        <span>
          <strong>妃妃市長</strong>
          <small>8 大政策・接棒台南</small>
        </span>
      </a>
      <p className="headerStatement">
        <i aria-hidden="true" />
        台南400年第一位女市長
      </p>
      <nav aria-label="主要導覽">
        {navItems.map((item) => (
          <a href={item.href} key={item.href}>
            {item.label}
          </a>
        ))}
        <a className="headerCta" href="#policy-viewer">
          開始觀看
        </a>
      </nav>
    </header>
  );
}
