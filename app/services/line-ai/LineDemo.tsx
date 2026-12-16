"use client";
import { useState } from "react";
import { CalendarDays, House } from "lucide-react";
import styles from "./page.module.css";

const options = [
  { label: "地域イベント", Icon: CalendarDays },
  { label: "住まいの相談", Icon: House },
];

export default function LineDemo() {
  const [active, setActive] = useState(0);
  return (
    <div className={styles.demo}>
      <div className={styles.phone}>
        <div className={styles.top}>
          ‹　まちの不動産　<span>☰</span>
        </div>
        <div className={styles.chat} aria-live="polite">
          {active === 0 ? (
            <>
              <div className={styles.picture}></div>
              <b>今週末は駅前マルシェ！</b>
              <div>
                日曜の朝、駅前広場に地元の野菜や焼きたてパンのお店が集まります。お散歩がてら立ち寄ってみませんか？
              </div>
            </>
          ) : (
            <>
              <div className={styles.question}>
                子どもの入学前に住み替えたいです。何から始めればいいですか？
              </div>
              <b>AIアシスタント</b>
              まずはご希望の地域と入居時期を整理しましょう。今のお住まいの売却もお考えですか？
            </>
          )}
        </div>
        <div className={styles.menu}>
          {options.map(({ label, Icon }, index) => (
            <button
              key={label}
              type="button"
              aria-pressed={active === index}
              onClick={() => setActive(index)}
            >
              <Icon aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>
      </div>
      <small>↑ メニューを押して体験できます（表示例）</small>
    </div>
  );
}
