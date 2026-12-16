"use client";

import { useState } from "react";
import styles from "./page.module.css";

const id = "line-ai-story";

function playStory() {
  const player = document.getElementById(id);
  if (!(player instanceof HTMLVideoElement)) return;
  player.scrollIntoView({
    block: "center",
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
  });
  player.focus({ preventScroll: true });
  player.play().catch(() => {
    // Keep the browser's own controls available if playback is restricted.
    player.controls = true;
  });
}

export function StoryLink() {
  return (
    <a
      href={`#${id}`}
      className={styles.watch}
      onClick={(event) => {
        event.preventDefault();
        playStory();
      }}
    >
      <span aria-hidden="true">▶</span> 30秒の動画を見る
    </a>
  );
}

export default function Story() {
  const [started, setStarted] = useState(false);
  return (
    <section className={styles.story} aria-label="サービス紹介動画">
      <div className={styles.screen}>
        <video
          id={id}
          width="1280"
          height="720"
          controls
          playsInline
          preload="none"
          aria-label="駅前マルシェから住み替え相談へ。地域密着型LINEサービスの紹介（30秒）"
          poster="/videos/line-ai.webp"
          src="/videos/line-ai.mp4"
          onPlay={() => setStarted(true)}
          onEnded={() => setStarted(false)}
          onError={() => setStarted(true)}
        />
        {!started && (
          <button
            type="button"
            className={styles.cover}
            aria-controls={id}
            onClick={() => {
              setStarted(true);
              playStory();
            }}
          >
            <span>
              駅前マルシェから
              <br />
              住み替えの相談へ。
            </span>
            <span className={styles.play}>
              <span aria-hidden="true">▶</span> 動画を再生　0:30
            </span>
          </button>
        )}
      </div>
      <details>
        <summary>動画の内容を読む</summary>
        <p>
          「日曜は駅前マルシェへ！」まちの不動産から届いたLINEをきっかけに親子は週末の街へ出かけます。
        </p>
        <p>
          数か月後、ランドセルを背負う娘を見て、母親は同じLINEで「娘の入学前に学校の近くへ住み替えたいのですが」と相談します。AIが「ご入学おめでとうございます。ご希望の学区を教えていただけますか？」と最初のご希望を伺います。
        </p>
        <p>
          地域の話題から住まいの相談へ。EkusidはLINE公式アカウントの開設からAIの構築・運用まで支援します。まずは30分の無料相談から。
        </p>
      </details>
    </section>
  );
}
