import { useEffect, useRef } from "react";
import { assetUrl } from "../data/assets";

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const applyPreference = () => {
      if (!videoRef.current) return;
      if (mediaQuery.matches) {
        videoRef.current.pause();
      } else {
        void videoRef.current.play().catch(() => undefined);
      }
    };
    applyPreference();
    mediaQuery.addEventListener("change", applyPreference);
    return () => mediaQuery.removeEventListener("change", applyPreference);
  }, []);

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="heroCopyBlock">
        <p className="heroEyebrow">台南400年第一位女市長</p>
        <h1 id="hero-title">
          <span>妃妃市長</span>
          <em>接棒台南</em>
        </h1>
        <p className="heroLead">8 大政策，妃妃市長從點線面串聯大台南</p>
        <div className="heroActions">
          <a className="primaryButton" href="#policy-viewer">
            開始觀看
            <span aria-hidden="true">↓</span>
          </a>
          <a className="textButton" href="#mission-index">
            認識 8 大政策
          </a>
        </div>
        <div className="heroProgress" aria-label="八大政策系列">
          <span>01</span>
          <i aria-hidden="true" />
          <span>08</span>
        </div>
      </div>
      <div className="heroMedia">
        <video
          ref={videoRef}
          src={assetUrl("assets/videos/hero/feifei-hero.mp4")}
          poster={assetUrl("assets/images/hero/feifei-brand.webp")}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="妃妃市長接棒台南人物主視覺動畫"
        />
        <div className="heroMediaFade" aria-hidden="true" />
      </div>
    </section>
  );
}
