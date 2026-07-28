import { useEffect, useMemo, useRef, useState } from "react";
import { assetUrl } from "../data/assets";
import type { Policy } from "../types/policy";

type VideoPlayerProps = {
  policy: Policy;
};

export function VideoPlayer({ policy }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  useEffect(() => {
    setFailed(false);
    setCurrentTime(0);
  }, [policy.id]);

  const activeChapter = useMemo(() => {
    return (
      [...policy.chapters]
        .reverse()
        .find((chapter) => currentTime >= chapter.time) ?? policy.chapters[0]
    );
  }, [currentTime, policy.chapters]);

  const jumpTo = (time: number) => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = time;
    void videoRef.current.play();
  };

  if (!policy.videoUrl || failed) {
    return (
      <div className="videoUnavailable" role="status">
        <span>{policy.episode}</span>
        <strong>{failed ? "影片暫時無法播放" : "政策影片即將上線"}</strong>
        <p>
          {failed
            ? "政策內容仍可繼續閱讀，請稍後再試。"
            : "完整政策方向已先整理在右側，正式影片可直接替換上線。"}
        </p>
        <small>16 : 9</small>
      </div>
    );
  }

  return (
    <div className="videoPlayer">
      <video
        ref={videoRef}
        key={policy.videoUrl}
        src={assetUrl(policy.videoUrl)}
        poster={policy.posterUrl ? assetUrl(policy.posterUrl) : undefined}
        controls
        playsInline
        preload="metadata"
        onError={() => setFailed(true)}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
      >
        {policy.subtitleUrl ? (
          <track
            src={assetUrl(policy.subtitleUrl)}
            kind="subtitles"
            srcLang="zh-Hant"
            label="繁體中文"
            default
          />
        ) : null}
        您的瀏覽器不支援影片播放。
      </video>
      {policy.chapters.length > 0 ? (
        <div className="videoChapters" aria-label="影片政策章節">
          <p aria-live="polite">
            <span>NOW</span>
            {activeChapter?.label}
          </p>
          <div>
            {policy.chapters.map((chapter) => (
              <button
                type="button"
                key={`${policy.id}-${chapter.time}`}
                onClick={() => jumpTo(chapter.time)}
                className={activeChapter?.time === chapter.time ? "isCurrent" : ""}
                aria-label={`跳到${chapter.label}`}
              >
                <span>
                  {Math.floor(chapter.time / 60)}:
                  {String(chapter.time % 60).padStart(2, "0")}
                </span>
                {chapter.label}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
