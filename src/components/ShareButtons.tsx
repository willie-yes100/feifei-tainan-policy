import { useState } from "react";
import type { Policy } from "../types/policy";

type ShareButtonsProps = {
  policy: Policy;
};

export function ShareButtons({ policy }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const shareUrl = () =>
    `${window.location.origin}${window.location.pathname}#${policy.id}`;
  const shareText = `${policy.title}｜妃妃市長 8 大政策・接棒台南`;

  const openShare = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer,width=720,height=640");
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl());
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = shareUrl();
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const nativeShare = async () => {
    if (!navigator.share) {
      await copyLink();
      return;
    }
    try {
      await navigator.share({
        title: shareText,
        text: policy.headline,
        url: shareUrl(),
      });
    } catch {
      // 使用者關閉原生分享面板時，不顯示錯誤。
    }
  };

  return (
    <section className="shareSection" aria-labelledby="share-title">
      <div>
        <span>SHARE THE POLICY</span>
        <h2 id="share-title">把你在意的政策，分享出去</h2>
        <p>目前分享：{shareText}</p>
      </div>
      <div className="shareButtons" aria-label="社群分享">
        <button type="button" onClick={nativeShare}>
          分享
        </button>
        <button
          type="button"
          onClick={() =>
            openShare(
              `https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(
                shareUrl(),
              )}`,
            )
          }
        >
          LINE
        </button>
        <button
          type="button"
          onClick={() =>
            openShare(
              `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                shareUrl(),
              )}`,
            )
          }
        >
          Facebook
        </button>
        <button
          type="button"
          onClick={() =>
            openShare(
              `https://www.threads.net/intent/post?text=${encodeURIComponent(
                `${shareText}\n${shareUrl()}`,
              )}`,
            )
          }
        >
          Threads
        </button>
        <button type="button" onClick={copyLink} aria-live="polite">
          {copied ? "已複製" : "複製連結"}
        </button>
      </div>
    </section>
  );
}
