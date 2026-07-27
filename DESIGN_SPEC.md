# 合同会社Ekusid コーポレートサイト 設計書 v1.0

> 作成日: 2026-07-06  
> 代表者: 橘 大輔  
> 会社名: 合同会社Ekusid

---

## 目次

1. [ブランド分析](#chapter-1ブランド分析)
2. [ブランドポジショニング](#chapter-2ブランドポジショニング)
3. [USP（独自の強み）](#chapter-3usp独自の強み)
4. [ペルソナ設計](#chapter-4ペルソナ設計)
5. [カスタマージャーニー](#chapter-5カスタマージャーニー)
6. [サイトマップ](#chapter-6サイトマップ)
7. [情報設計（IA）](#chapter-7情報設計ia)
8. [TOPページ詳細設計](#chapter-8topページ詳細設計)
9. [各ページ設計](#chapter-9各ページ設計)
10. [UIデザインシステム](#chapter-10uiデザインシステム)
11. [SEO設計](#chapter-11seo設計)
12. [コピーライティング設計](#chapter-12コピーライティング設計)
13. [CTA設計](#chapter-13cta設計)
14. [コンテンツ戦略](#chapter-14コンテンツ戦略)
15. [開発仕様](#chapter-15開発仕様)
16. [今後の拡張案](#chapter-16今後の拡張案)

---

## CHAPTER 1｜ブランド分析

### 1-1. 市場環境分析（3C + PEST）

**PEST分析**

| 軸 | 機会 | 脅威 |
|---|---|---|
| **Political** | DX推進補助金（IT導入補助金・省力化投資補助金）政策継続 | 個人情報保護法強化、セキュリティ規制 |
| **Economic** | 中小企業のDX投資増加、不動産DX需要拡大 | 景気後退時のIT投資削減リスク |
| **Social** | 人手不足による業務自動化ニーズ急増、AI活用の一般化 | IT人材の採用競争激化 |
| **Technology** | 生成AI・AIエージェントの急速な普及、クラウド成熟 | 大手SaaSによる直接導入の容易化 |

**3C分析**

| 軸 | 内容 |
|---|---|
| **Customer** | 不動産会社・中小企業・スタートアップ。IT担当者不在が多く、「何から始めればいいか分からない」課題を抱える。信頼できるパートナーを求めている |
| **Competitor** | 大手SIer（コスト高・大企業向け）、フリーランス（品質・継続性不安）、Web制作特化会社（DX支援不可）、コンサルファーム（実装力不足） |
| **Company** | 不動産業界の業務知識 × IT実装力 × Webマーケティング の三角形を持つ唯一のポジション。小回りが利き、伴走支援が可能 |

### 1-2. 競合ポジショニング分析

```
                  ■ DX支援力（高）
                  │
     大手SIer      │        Ekusid ★
   （コスト高）     │   （業界特化×伴走型）
                  │
──────────────────┼──────────────────
  業界知識（低）   │        業界知識（高）
                  │
  Web制作会社      │
  （マーケのみ）   │
                  │
                  ■ DX支援力（低）
```

**Ekusidのポジション:** 「不動産業界への深い理解 × DX実装力 × Webマーケティング」を三位一体で提供できる、中小企業向けDXパートナー。このポジションを取れる競合は現時点でほぼ存在しない。

---

## CHAPTER 2｜ブランドポジショニング

### 2-1. ポジショニングステートメント

> **For** IT担当者がいない不動産会社・中小企業  
> **Who** 業務改善とWebからの集客強化を同時に実現したい  
> **Ekusid is** 不動産業界の知見とITを融合したDXパートナー  
> **That** 課題分析から実装・改善まで伴走型で支援する  
> **Unlike** 大手SIerやWeb制作会社  
> **Our difference is** 業界理解と実装力とマーケティングを一社で担える唯一のパートナーシップ

### 2-2. ブランドピラミッド

```
        ┌──────────────────────────┐
        │    BRAND ESSENCE         │
        │  「ITで、企業を進化させる」  │
        └──────────────────────────┘
              ↑
        ┌──────────────────────────┐
        │   BRAND PERSONALITY      │
        │  Smart / Trust / Premium │
        │  Modern / Innovation     │
        └──────────────────────────┘
              ↑
        ┌──────────────────────────┐
        │   EMOTIONAL BENEFIT      │
        │  「安心して任せられる」     │
        │  「ビジネスが成長する実感」  │
        └──────────────────────────┘
              ↑
        ┌──────────────────────────┐
        │   FUNCTIONAL BENEFIT     │
        │  業務が効率化される        │
        │  Web経由の問い合わせが増える│
        │  DXが進む                 │
        └──────────────────────────┘
              ↑
        ┌──────────────────────────┐
        │    ATTRIBUTES            │
        │  不動産業界の知見          │
        │  DX×Web一体支援            │
        │  AI活用・AIO対応          │
        │  伴走型コンサルティング     │
        └──────────────────────────┘
```

---

## CHAPTER 3｜USP（独自の強み）

### 3-1. コアUSP

**「不動産×DX×Webマーケティングを一社で完結」**

> 業界の現場を知っているから、的外れなIT提案をしない。  
> コンサルだけでなく実装まで担うから、絵に描いた餅にならない。  
> WebマーケティングまでカバーするからDX後の集客まで支援できる。

### 3-2. USPの証明構造

| USP要素 | 根拠 | 競合との差別化 |
|---|---|---|
| 不動産業界の理解 | 業界での実務知見（代表 橘大輔の経験） | 汎用SIerにはない業務文脈の理解 |
| DX実装力 | 業務改善〜AI活用〜クラウド導入まで一貫 | コンサルファームは実装できない |
| Webマーケティング | SEO・AIO・CRO・LPO・AI相談ページ | Web制作会社はDXまで踏み込まない |
| 伴走型支援 | 継続的な改善パートナーシップ | スポット案件に終わらない関係性 |
| AI時代への対応 | AIO・AI相談ページ・質問ログ分析 | ほぼ全競合が未対応 |

---

## CHAPTER 4｜ペルソナ設計

### 4-1. Primary Persona「佐藤 健一」

```
┌─────────────────────────────────────────────────────┐
│  佐藤 健一（42歳）                                    │
│  不動産会社 / 営業部長 → 経営企画兼任                  │
│  従業員数：30名 / 設立15年の地域密着型不動産会社        │
├─────────────────────────────────────────────────────┤
│  GOALS                    │  FRUSTRATIONS             │
│  ・業務の属人化を解消したい  │  ・IT会社に頼むと高い      │
│  ・Web集客を強化したい      │  ・何を頼めばいいか不明    │
│  ・DXって何から始めるの？   │  ・導入後に放置された経験  │
│  ・社員の残業を減らしたい   │  ・専門用語が多すぎる      │
├─────────────────────────────────────────────────────┤
│  TECH LITERACY: ★★☆☆☆    │  DECISION POWER: ★★★★★  │
│  INFO SOURCE: Google / 紹介 │  BUDGET: 月30〜100万円    │
└─────────────────────────────────────────────────────┘
```

**インサイト:** 「IT会社に頼んだら高くて使えないものを作られた」という過去の失敗体験を持つ。業界知識を持った「話が通じるIT会社」を求めている。

### 4-2. Secondary Persona「田中 美咲」

```
┌─────────────────────────────────────────────────────┐
│  田中 美咲（35歳）                                    │
│  中小企業 / 総務・IT推進担当（兼任）                   │
│  従業員数：50名 / 製造・流通系中小企業                 │
├─────────────────────────────────────────────────────┤
│  GOALS                    │  FRUSTRATIONS             │
│  ・ITツール導入の旗振り役   │  ・経営者に提案を通したい  │
│  ・業務フロー改善の実現     │  ・IT専門知識が足りない    │
│  ・成果を数値で示したい     │  ・ベンダーに依存したくない │
│  ・AI活用を会社に取り入れ   │  ・カタカナ用語が多くて困る│
├─────────────────────────────────────────────────────┤
│  TECH LITERACY: ★★★☆☆    │  DECISION POWER: ★★★☆☆  │
│  INFO SOURCE: Web検索 / SNS │  BUDGET: 月10〜50万円     │
└─────────────────────────────────────────────────────┘
```

---

## CHAPTER 5｜カスタマージャーニー

### Primary Persona「佐藤 健一」のジャーニー

| フェーズ | 認知 | 興味・検討 | 比較・評価 | 意思決定 | 継続 |
|---|---|---|---|---|---|
| **行動** | Google検索「不動産 DX 会社」「業務改善 IT」 | サイト閲覧、事例確認 | 他社と比較、料金確認 | 問い合わせ・無料相談 | 継続的な改善支援 |
| **思考** | 何かいい会社ないかな | ここは不動産に詳しそう | 費用対効果は？信頼できる？ | まず話を聞いてみよう | 任せ続けたい |
| **感情** | 不安・焦り | 期待・興味 | 慎重・疑念 | 決断・安堵 | 信頼・継続意志 |
| **タッチポイント** | Google SEO / AIO | TOPページ・Serviceページ | 実績・強みページ | CTAボタン・無料相談フォーム | メルマガ・定例レポート |
| **Ekusidの施策** | SEO対策・AIO対応・広告 | ブランドメッセージ・世界観 | 事例・強み・FAQ | 低ハードルCTA・AI相談ページ | 伴走型サポート体制 |

---

## CHAPTER 6｜サイトマップ

```
ekusid.co.jp/
│
├── / (TOP)
│   ├── Hero
│   ├── About（抜粋）
│   ├── Services（抜粋）
│   ├── Strength
│   ├── Message
│   └── Contact CTA
│
├── /about（会社概要）
│   ├── ミッション・ビジョン・バリュー
│   ├── 会社情報（代表: 橘 大輔）
│   └── メンバー紹介
│
├── /services（サービス一覧）
│   ├── /services/dx-consulting（DXコンサルティング）
│   │   ├── 業務改善コンサルティング
│   │   ├── DX推進支援
│   │   ├── AI活用支援
│   │   └── クラウド導入
│   └── /services/web-marketing（Webマーケティング）
│       ├── Webサイト制作
│       ├── SEO・AIO対策
│       ├── AI相談ページ導入支援
│       ├── 質問ログ分析・改善
│       └── CRO・LPO
│
├── /cases（実績・事例）※Phase 2で追加
│
├── /blog（お役立ちコンテンツ）
│   ├── DX関連記事
│   ├── Webマーケティング記事
│   └── 不動産×IT記事
│
├── /contact（お問い合わせ）
│
└── /privacy（プライバシーポリシー）
```

---

## CHAPTER 7｜情報設計（IA）

### 7-1. IA設計原則

1. **ユーザーゴール優先:** 「何ができるのか」より「何が解決されるのか」の視点で構造化
2. **段階的開示:** 概要→詳細の2ステップ構造。認知負荷を下げる
3. **コンバージョン動線:** 全ページからContactへの最短経路を確保
4. **信頼構築フロー:** 問題提起 → 解決策提示 → 実績 → 安心 → 行動

### 7-2. コンテンツ優先度マトリクス

| コンテンツ | 重要度 | 緊急度 | 優先順位 |
|---|---|---|---|
| TOPページ | 高 | 高 | **P0** |
| サービスページ（DX） | 高 | 高 | **P0** |
| サービスページ（Web） | 高 | 高 | **P0** |
| お問い合わせ | 高 | 高 | **P0** |
| 会社概要 | 高 | 中 | **P1** |
| ブログ | 中 | 中 | **P1** |
| 実績・事例 | 高 | 低（初期） | **P2** |

---

## CHAPTER 8｜TOPページ 詳細設計

### Section 01｜Hero

**レイアウト:** フルスクリーン（100vh）、左寄せレイアウト、右側に抽象的ビジュアル

**コピー構成:**

```
[眉コピー]  DX × Webマーケティング

[キャッチコピー]
不動産に、
ITという
新しい価値を。

[サブコピー]
業務改善とWeb戦略を通じて企業の成長を支援する、
DXパートナー。

[CTA]
[サービスを見る →]  [お問い合わせ]
 （ネイビー塗り）  （アウトライン）
```

**ビジュアル設計:**

- 背景色: `#FFFFFF`
- 右側ビジュアル: SVGベースの抽象グリッド + ライン + ドット。ネイビー（`#0F2747`）とエメラルドグリーン（`#12B886`）の細線。アニメーションで流れるライン演出（Framer Motion）
- キャッチコピー: `font-size: 72px / line-height: 1.1 / font-weight: 700`、ネイビー
- 「IT」の部分: エメラルドグリーンでアクセント
- スクロールインジケーター: ネイビー縦線 + "Scroll" テキスト

**アニメーション:**

- テキスト: 0.1s遅延のfade-up（行ごと）
- CTAボタン: 0.6s後にfade-in
- 背景ライン: ループするpath drawアニメーション

---

### Section 02｜About

**レイアウト:** 2カラム。左にテキスト、右に視覚的要素（数値 or 抽象図形）

```
[ラベル]  ABOUT EKUSID

[見出し]
ITを導入するのではなく、
企業を進化させる。

[本文]
Ekusidは、不動産業界で培った業務知見と
最新のIT技術を融合し、企業の業務改善と
集客を同時に支援するDXパートナーです。

ツールを入れることがゴールではありません。
お客様の課題を理解し、最適な仕組みを設計し、
成果へとつながる変化を共に創ります。

[リンク]  会社について詳しく見る →

[右側ビジュアル]
━━━━━━━━━
  不動産業界
  × DX
  × Webマーケティング
━━━━━━━━━
  三位一体の支援
```

---

### Section 03｜Services

**レイアウト:** 2カードの横並び（PCは2カラム、SPは縦積み）

**設計思想:** サービス名ではなく「お客様が得る成果」を中心に記述

```
[ラベル]  SERVICES

[見出し]
課題の分析から、成果の実現まで。

┌─────────────────────────┐  ┌─────────────────────────┐
│  [アイコン]               │  │  [アイコン]               │
│  DXコンサルティング        │  │  Webマーケティング         │
│                          │  │                          │
│  業務の非効率、属人化、     │  │  「見られているのに        │
│  IT活用の遅れ——           │  │  問い合わせが来ない」       │
│  現場を理解したうえで       │  │  その状況を変えます。       │
│  最適な仕組みを設計します。  │  │                          │
│                          │  │  制作から集客、AI活用まで   │
│  ・業務フロー改善          │  │  一貫してWebを成長資産へ。  │
│  ・AI活用支援             │  │                          │
│  ・クラウド導入            │  │  ・Webサイト制作           │
│  ・業務自動化             │  │  ・SEO・AIO対策            │
│                          │  │  ・AI相談ページ導入         │
│  [詳しく見る →]           │  │  [詳しく見る →]           │
└─────────────────────────┘  └─────────────────────────┘
```

**カードスタイル:**

- 背景: `#FFFFFF`、border: `1px solid #E5E7EB`
- 角丸: `16px`
- hover: `box-shadow: 0 8px 40px rgba(15,39,71,0.12)`、borderカラー `#12B886`
- トランジション: `300ms ease`

---

### Section 04｜Strength

**レイアウト:** 見出し + 4カラムの強み一覧

```
[ラベル]  WHY EKUSID

[見出し]
Ekusidが選ばれる
4つの理由。

[4グリッド]

01  [アイコン]              02  [アイコン]
不動産業界への            課題解決から
深い理解                 実装まで一貫

不動産業務の現場を知る     コンサルティングで
からこそ、的外れな提案を   終わらせない。設計から
しません。業務文脈を       実装・改善まで、
理解した上でITを設計。     ワンストップで対応。

03  [アイコン]              04  [アイコン]
成果につながる            伴走型で
Web戦略                  長期支援

集客、問い合わせ獲得、      導入後も継続的に
AI対応まで。Webを          サポート。お客様の成長に
成長し続ける営業資産へ      合わせて仕組みを
進化させます。             アップデートします。
```

---

### Section 05｜Message（Dark Section）

**レイアウト:** フルワイドネイビー背景、中央揃えテキスト

```
[背景: #0F2747]

[英語サブテキスト]
Business Growth Through Technology.

[メインメッセージ]
企業が成長するために、
テクノロジーをもっと身近に。

[本文]
私たちは、お客様とともに未来を創るパートナーであり続けます。
不動産業界の知見とITの力を融合し、
企業の業務とWebを、成果へ変え続けます。

[エメラルドグリーンのアクセントライン: 2px solid #12B886]
```

**タイポグラフィ:**

- 英語: `font-size: 14px / letter-spacing: 0.2em / color: #12B886`
- 見出し: `font-size: 48px / color: #FFFFFF`
- 本文: `color: rgba(255,255,255,0.7)`

---

### Section 06｜Contact CTA

**レイアウト:** 中央揃え、シンプルなCTAブロック

```
[見出し]
まずはお気軽に
ご相談ください。

[サブテキスト]
課題が明確でなくても構いません。
現状をお聞かせいただくことから始めます。

[CTA Button]
[  お問い合わせはこちら  →  ]
（ネイビー背景 / #FFFFFF テキスト / 角丸12px）
```

---

## CHAPTER 9｜各ページ設計

### 9-1. 会社概要（/about）

**ページ構成:**

| セクション | 内容 | 目的 |
|---|---|---|
| ページヒーロー | 「ITで、企業を進化させる。」 | ブランドメッセージの再確認 |
| ミッション | 「不動産に、ITという新しい価値を。」+ ビジョン文 | 存在意義の共感形成 |
| 会社情報テーブル | 社名・設立・所在地・事業内容・代表者 | 信頼性の担保 |
| 代表プロフィール | 橘 大輔 + ポートレート + メッセージ | 人の顔が見える安心感 |

**会社情報テーブル（コンテンツ）:**

| 項目 | 内容 |
|---|---|
| 社名 | 合同会社Ekusid |
| 代表者 | 橘 大輔（Daisuke Tachibana） |
| 事業内容 | DXコンサルティング、Webマーケティング |
| 所在地 | ※別途記入 |
| 設立 | ※別途記入 |
| URL | ekusid.co.jp |

**代表メッセージ（コピー）:**

> 私がこの会社を立ち上げた背景には、不動産業界で感じた「もったいなさ」があります。
>
> 優秀なビジネスを持ちながらも、業務の非効率やWebの弱さによって、本来届くべきお客様に届いていない企業をたくさん見てきました。
>
> ITは手段です。目的は、企業が成長すること。
>
> 私たちEkusidは、業界を理解したうえで、お客様の事業成長に本当に必要なITの使い方を共に考えます。
>
> 橘 大輔

---

### 9-2. DXコンサルティング（/services/dx-consulting）

**ページ構成:**

```
① ページヒーロー
  「業務の課題を、ITで解決する。」
  〜IT担当者がいなくても、現場を理解したコンサルタントが伴走します〜

② 課題提起セクション「こんなお悩みはありませんか？」
  ・業務がExcelと紙に依存している
  ・属人化していてノウハウが引き継げない
  ・DXを始めたいが何から手をつければいいか分からない
  ・導入したシステムが使われていない

③ サービス詳細（4項目 × カード形式）
  ・業務改善コンサルティング
  ・DX推進支援
  ・AI活用支援
  ・クラウド導入・業務自動化

④ 支援フロー（How We Work）
  STEP 1: ヒアリング・課題分析
  STEP 2: 改善提案・ロードマップ設計
  STEP 3: ツール選定・実装支援
  STEP 4: 運用定着・伴走改善

⑤ こんな企業に選ばれています
  業種・規模・課題タイプ別のターゲット明示

⑥ CTA
  「まずは現状をお聞かせください」
```

---

### 9-3. Webマーケティング（/services/web-marketing）

**ページ構成:**

```
① ページヒーロー
  「Webサイトを、成長する営業資産へ。」
  〜制作して終わりではなく、成果が出続ける仕組みを構築します〜

② 課題提起
  ・Webサイトを作ったが問い合わせが来ない
  ・GoogleのSEOだけでは限界を感じる
  ・AIで検索する人が増えてきた（AIO対策）
  ・広告を出しても費用対効果が分からない

③ サービス体系図
  Webサイト制作 → SEO/AIO → AI相談ページ → 質問ログ分析 → 改善 →（ループ）

④ AI相談ページ（cross連携）の紹介
  「読むサイト」から「相談できるサイト」へ
  ビフォー・アフターの比較表示

⑤ AI時代のWeb戦略
  SEO × AIO × AI相談ページの統合戦略を図解

⑥ 提供サービス一覧（カード形式）

⑦ CTA
```

---

### 9-4. お問い合わせ（/contact）

**フォーム設計:**

| フィールド | タイプ | 必須 | 備考 |
|---|---|---|---|
| お名前 | text | ✓ | placeholder: 山田 太郎 |
| 会社名 | text | ✓ | placeholder: 株式会社〇〇 |
| メールアドレス | email | ✓ | バリデーション必須 |
| 電話番号 | tel | - | ハイフンなし対応 |
| お問い合わせ種別 | select | ✓ | DXコンサル / Webマーケ / その他 |
| ご相談内容 | textarea | ✓ | 5行 |
| プライバシーポリシー同意 | checkbox | ✓ | |

**設計方針:** フォームは最小入力数に絞り、離脱を防ぐ。確認ページ → 完了ページの3ステップ構成。

---

### 9-5. ブログ（/blog）

**カテゴリ構成:**

| カテゴリ | 目的 | SEOキーワード方向 |
|---|---|---|
| DX・業務改善 | DXコンサル訴求 | 「不動産 DX」「業務改善 中小企業」 |
| Webマーケティング | Web支援訴求 | 「AIO対策」「AI相談ページ」 |
| 不動産×IT | 業界特化コンテンツ | 「不動産 業務効率化」「不動産 IT活用」 |

---

## CHAPTER 10｜UIデザインシステム

### 10-1. デザイントークン

```css
/* ===== COLORS ===== */
--color-white:       #FFFFFF;
--color-navy:        #0F2747;
--color-emerald:     #12B886;
--color-text:        #222222;
--color-gray:        #6B7280;
--color-border:      #E5E7EB;
--color-bg-light:    #F9FAFB;

/* ===== TYPOGRAPHY ===== */
--font-sans:         'Inter', 'Noto Sans JP', sans-serif;
--font-weight-regular: 400;
--font-weight-medium:  500;
--font-weight-bold:    700;

/* Display Scale */
--text-display-xl:   font-size: 80px / line-height: 1.05 / letter-spacing: -0.02em;
--text-display-lg:   font-size: 64px / line-height: 1.1;
--text-display-md:   font-size: 48px / line-height: 1.15;
--text-heading-xl:   font-size: 40px / line-height: 1.2;
--text-heading-lg:   font-size: 32px / line-height: 1.25;
--text-heading-md:   font-size: 24px / line-height: 1.3;
--text-body-lg:      font-size: 18px / line-height: 1.75;
--text-body-md:      font-size: 16px / line-height: 1.7;
--text-body-sm:      font-size: 14px / line-height: 1.6;
--text-label:        font-size: 12px / letter-spacing: 0.15em / uppercase;

/* ===== SPACING ===== */
--space-section:     128px;   /* セクション間余白（PC） */
--space-section-sm:  80px;    /* セクション間余白（SP） */
--space-component:   64px;    /* コンポーネント間 */
--space-element:     32px;    /* 要素間 */

/* ===== LAYOUT ===== */
--grid-columns:      12;
--container-max:     1200px;
--container-pad:     clamp(24px, 5vw, 80px);

/* ===== BORDERS ===== */
--radius-card:       16px;
--radius-button:     12px;
--radius-badge:      999px;

/* ===== SHADOWS ===== */
--shadow-card:       0 4px 24px rgba(15, 39, 71, 0.08);
--shadow-card-hover: 0 8px 40px rgba(15, 39, 71, 0.14);
--shadow-button:     0 2px 8px rgba(15, 39, 71, 0.2);

/* ===== TRANSITIONS ===== */
--transition-fast:   150ms ease;
--transition-base:   300ms ease;
--transition-slow:   500ms ease;
```

### 10-2. コンポーネント仕様

#### Button

```tsx
// Primary Button
<button className="
  inline-flex items-center gap-2
  px-6 py-3.5
  bg-[#0F2747] text-white
  rounded-[12px]
  text-[15px] font-medium
  transition-all duration-300
  hover:bg-[#1a3a6b] hover:shadow-lg hover:-translate-y-0.5
  focus:outline-none focus:ring-2 focus:ring-[#0F2747]/50
">
  サービスを見る <ArrowRight size={16} />
</button>

// Secondary Button (Outline)
<button className="
  inline-flex items-center gap-2
  px-6 py-3.5
  border border-[#0F2747] text-[#0F2747]
  rounded-[12px]
  text-[15px] font-medium
  transition-all duration-300
  hover:bg-[#0F2747] hover:text-white
">
  お問い合わせ
</button>
```

#### Card

```tsx
<div className="
  bg-white rounded-[16px]
  border border-[#E5E7EB]
  p-8
  transition-all duration-300
  hover:border-[#12B886]
  hover:shadow-[0_8px_40px_rgba(15,39,71,0.12)]
  hover:-translate-y-1
  cursor-pointer
">
  {/* content */}
</div>
```

#### Section Label

```tsx
<span className="
  text-[12px] font-medium
  tracking-[0.15em] uppercase
  text-[#12B886]
">
  ABOUT EKUSID
</span>
```

#### Divider Line（エメラルドグリーン）

```tsx
<div className="w-8 h-0.5 bg-[#12B886] mb-6" />
```

### 10-3. タイポグラフィシステム（日本語対応）

| 用途 | フォント | サイズ（PC） | サイズ（SP） | ウェイト | 行間 |
|---|---|---|---|---|---|
| Hero キャッチコピー | Noto Sans JP | 72px | 40px | 700 | 1.1 |
| セクション見出し | Noto Sans JP | 48px | 32px | 700 | 1.2 |
| サブ見出し | Noto Sans JP | 24px | 20px | 600 | 1.3 |
| 本文 | Noto Sans JP | 16px | 15px | 400 | 1.75 |
| 英語アクセント | Inter | 12-14px | 12px | 500 | — |
| ラベル | Inter | 12px | 12px | 500 | — |
| ボタンテキスト | Noto Sans JP / Inter | 15px | 15px | 500 | — |

### 10-4. レスポンシブブレークポイント

```
sm:  640px   スマートフォン横
md:  768px   タブレット
lg:  1024px  ノートPC
xl:  1280px  デスクトップ
2xl: 1536px  ワイドモニター
```

- コンテナ最大幅: `1200px`
- 中央揃え
- 横padding: `clamp(24px, 5vw, 80px)`

### 10-5. アニメーション設計（Framer Motion）

```tsx
// フェードアップ（スクロールトリガー）
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
  }
}

// スタガー（子要素の連続表示）
const stagger = {
  visible: {
    transition: { staggerChildren: 0.12 }
  }
}

// 使用方法
<motion.div
  variants={fadeUp}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, margin: "-80px" }}
>
  {/* content */}
</motion.div>
```

---

## CHAPTER 11｜SEO設計

### 11-1. キーワード戦略マップ

| 優先度 | キーワード | 月間検索量（推定） | 競合難易度 | 対象ページ |
|---|---|---|---|---|
| **P0** | 不動産 DX コンサルティング | 中 | 低 | /services/dx-consulting |
| **P0** | 不動産 業務改善 IT | 中 | 低 | /services/dx-consulting |
| **P0** | 中小企業 DX パートナー | 中 | 中 | TOP |
| **P1** | AIO対策 | 低（成長中） | 低 | /services/web-marketing |
| **P1** | AI相談ページ 導入 | 低（成長中） | 低 | /services/web-marketing |
| **P1** | Web制作 DX コンサル 一貫 | 低 | 低 | TOP / Services |
| **P2** | 不動産 IT 活用 事例 | 中 | 中 | /blog |
| **P2** | 業務フロー改善 中小企業 | 中 | 中 | /blog |

### 11-2. メタ情報設計

**TOPページ**

```html
<title>合同会社Ekusid | 不動産×DX×Webマーケティングのプロフェッショナル</title>
<meta name="description" content="Ekusidは、不動産業界の知見とIT技術を融合したDXコンサルティング・Webマーケティング会社です。業務改善からAI活用、Webサイト制作・SEO・AIO対策まで一貫して支援します。" />
```

**DXコンサルティング**

```html
<title>DXコンサルティング | 不動産・中小企業の業務改善を支援 | Ekusid</title>
<meta name="description" content="業務フロー改善・AI活用・クラウド導入・業務自動化を伴走型でサポート。IT担当者がいない不動産会社・中小企業のDX推進をワンストップで支援します。" />
```

**Webマーケティング**

```html
<title>Webマーケティング | SEO・AIO・AI相談ページで成果を出す | Ekusid</title>
<meta name="description" content="Webサイト制作からSEO・AIO対策、AI相談ページ導入、質問ログ分析まで。Webを成長し続ける営業資産へ進化させます。" />
```

### 11-3. 構造化データ（Schema.org）

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "合同会社Ekusid",
  "url": "https://ekusid.co.jp",
  "description": "不動産×DX×Webマーケティングの専門企業",
  "founder": {
    "@type": "Person",
    "name": "橘 大輔",
    "jobTitle": "代表社員"
  },
  "areaServed": "JP",
  "serviceType": ["DXコンサルティング", "Webマーケティング"]
}
```

### 11-4. Core Web Vitals 最適化指針

| 指標 | 目標値 | 主な施策 |
|---|---|---|
| **LCP** | < 2.5s | Next.js Image最適化、フォントpreload、Critical CSS |
| **FID / INP** | < 100ms | Interaction分割、useTransition活用 |
| **CLS** | < 0.1 | 画像サイズ明示、フォントfallback設定 |

### 11-5. AIO（AI Optimization）対応方針

- **構造化データ:** Schema.orgで事業・サービス・人物情報を明示
- **E-E-A-T強化:** 代表橘大輔の専門性・経験をAboutページで可視化
- **FAQ充実:** よくある質問をFAQページ・各サービスページに実装
- **llms.txt設置:** AIクローラー向けサイト概要ファイルをルートに設置
- **コンテンツの引用されやすさ:** 数値・定義・手順を明示した記事構成

---

## CHAPTER 12｜コピーライティング設計

### 12-1. トーン & ボイス

| 属性 | 方針 |
|---|---|
| **言葉のトーン** | 知性的・誠実・自信がある。過度に馴れ馴れしくない |
| **文体** | 体言止めと「です・ます」の混在。簡潔で余白のある文章 |
| **避けるべき言葉** | 「最安値」「業界No.1」「完全」「絶対」などの誇大表現 |
| **積極的に使う表現** | 「共に」「伴走」「成果」「進化」「課題」「仕組み」 |

### 12-2. コアメッセージ体系

```
ブランドメッセージ（最上位）
└── 「不動産に、ITという新しい価値を。」

サービスメッセージ
├── DXコンサル:  「業務の課題を、ITで解決する。」
└── Webマーケ:   「Webサイトを、成長する営業資産へ。」

機能メッセージ
├── 「IT担当者がいなくても大丈夫です。」
├── 「導入して終わりではありません。」
└── 「AIを使うことが目的ではありません。」

Proof Points
├── 「不動産業界の業務を理解したコンサルタント」
├── 「コンサルから実装まで一社で完結」
└── 「AIO・AI相談ページ対応の次世代Web戦略」
```

### 12-3. 代表メッセージ（/aboutページ）

> 私がこの会社を立ち上げた背景には、不動産業界で感じた「もったいなさ」があります。
>
> 優秀なビジネスを持ちながらも、業務の非効率やWebの弱さによって、本来届くべきお客様に届いていない企業をたくさん見てきました。
>
> ITは手段です。目的は、企業が成長すること。
>
> 私たちEkusidは、業界を理解したうえで、お客様の事業成長に本当に必要なITの使い方を共に考えます。
>
> 代表社員　橘 大輔

### 12-4. 会社紹介文（/about本文）

> 私たちは、「ITを入れること」がゴールだとは考えていません。
>
> 大切なのは、お客様の業務が変わること。集客が改善されること。そして、事業が成長すること。
>
> Ekusidは、不動産業界の業務知識とIT技術・Webマーケティングを融合し、企業の成長を包括的に支援するDXパートナーです。
>
> 現場を理解したコンサルタントが、課題の発見から仕組みの設計・実装・改善まで、長期的に伴走します。

### 12-5. ページ別強みコピー

| 強み | 見出し | 説明文 |
|---|---|---|
| 不動産業界理解 | 業界の言葉で、課題を理解する。 | 不動産業務の現場を熟知しているから、「なぜその業務が非効率なのか」を素早く把握できます。 |
| 一貫対応 | 提案で終わらない、実装まで担う。 | コンサルティングと開発・導入を分離しません。設計した仕組みをそのまま形にします。 |
| Web成長戦略 | Webを、最強の営業パーソンに。 | SEO・AIO・AI相談ページ・分析・改善を組み合わせ、集客と問い合わせを継続的に増やします。 |
| 伴走型支援 | 導入後も、一緒に成長する。 | 成果は導入直後には出ません。月次改善・データ分析・提案を継続し、長期的な成長を支えます。 |

---

## CHAPTER 13｜CTA設計

### 13-1. CTA戦略マップ

| 位置 | CTA文言 | デザイン | 目的 |
|---|---|---|---|
| Heroセクション | サービスを見る → | Primary（ネイビー） | 情報収集への誘導 |
| Heroセクション | お問い合わせ | Secondary（アウトライン） | 即決ユーザーへのCV |
| 各サービスカード | 詳しく見る → | テキストリンク（緑） | サービスページへ |
| Strengthセクション後 | まずは無料でご相談ください | Primary（大型） | 検討中ユーザーへのCV |
| Contactセクション | お問い合わせはこちら → | Primary（大型） | 最終コンバージョン |
| 固定ヘッダー | お問い合わせ | Primary（小型） | 常時表示CV |

### 13-2. マイクロコピー

**問い合わせフォーム上部:**

```
課題が明確でなくても構いません。
現状のお困りごとをそのままお聞かせください。
```

**送信ボタン:**

```
送信する →
```

**送信完了ページ:**

```
お問い合わせありがとうございます。
2営業日以内にご連絡いたします。
```

---

## CHAPTER 14｜コンテンツ戦略

### 14-1. トピッククラスター構造

```
[Pillar Page] 不動産会社のDX推進完全ガイド
├── 不動産業務のよくある課題とIT解決策
├── 不動産会社がDXを始める手順
├── 不動産×AI活用の最新事例
├── IT導入補助金の活用方法
└── 不動産会社向けクラウドツール比較

[Pillar Page] 中小企業Webマーケティング実践ガイド
├── AIO対策（AI検索最適化）とは？
├── AI相談ページがコンバージョンを上げる理由
├── ChatGPT時代のSEO戦略
├── CV改善の進め方（LPO・CRO）
└── Webサイト質問ログ分析の活用法
```

### 14-2. コンテンツカレンダー（初期3ヶ月）

| 月 | 記事数 | テーマ | CV目的 |
|---|---|---|---|
| 1ヶ月目 | 4本 | DX基礎・不動産IT課題 | DXコンサル問い合わせ |
| 2ヶ月目 | 4本 | AIO・AI相談ページ | Webマーケ問い合わせ |
| 3ヶ月目 | 4本 | 業務自動化・AI活用事例 | 両サービス問い合わせ |

---

## CHAPTER 15｜開発仕様

### 15-1. 技術スタック

| カテゴリ | 採用技術 | バージョン |
|---|---|---|
| フレームワーク | Next.js (App Router) | 14+ |
| 言語 | TypeScript | 5+ |
| スタイリング | Tailwind CSS | v3 |
| UIコンポーネント | shadcn/ui | latest |
| アニメーション | Framer Motion | v10 |
| フォーム | React Hook Form + Zod | latest |
| アイコン | Lucide React | latest |
| フォント | next/font (Inter + Noto Sans JP) | — |
| メール送信 | Resend | latest |
| CMS（ブログ） | Markdown + gray-matter | — |
| デプロイ | Vercel | — |
| 解析 | Google Analytics 4 + Search Console | — |

### 15-2. ディレクトリ構成

```
ekusid/
├── app/
│   ├── layout.tsx
│   ├── page.tsx                      # TOPページ
│   ├── about/
│   │   └── page.tsx
│   ├── services/
│   │   ├── page.tsx
│   │   ├── dx-consulting/
│   │   │   └── page.tsx
│   │   └── web-marketing/
│   │       └── page.tsx
│   ├── blog/
│   │   ├── page.tsx
│   │   └── [slug]/
│   │       └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   └── api/
│       └── contact/
│           └── route.ts
│
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── Navigation.tsx
│   ├── sections/                     # TOPページセクション
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Services.tsx
│   │   ├── Strength.tsx
│   │   ├── Message.tsx
│   │   └── ContactCta.tsx
│   ├── ui/                           # shadcn/ui + カスタム
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── SectionLabel.tsx
│   │   └── AnimatedSection.tsx
│   └── forms/
│       └── ContactForm.tsx
│
├── lib/
│   ├── utils.ts
│   └── validations.ts
│
├── public/
│   ├── og-image.jpg
│   └── favicon.ico
│
└── styles/
    └── globals.css
```

### 15-3. パフォーマンス最適化仕様

```typescript
// next.config.ts
const config = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },
}

// フォント最適化（app/layout.tsx）
import { Inter, Noto_Sans_JP } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const noto = Noto_Sans_JP({
  weight: ['400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-noto',
  display: 'swap',
})
```

### 15-4. アクセシビリティ要件

| 要件 | 実装方法 |
|---|---|
| WCAG 2.1 AA準拠 | コントラスト比 4.5:1以上 |
| キーボードナビゲーション | focus-visible、tabIndex管理 |
| スクリーンリーダー | aria-label、role、alt属性の適切な設定 |
| 削減モーション対応 | `prefers-reduced-motion` メディアクエリ |
| セマンティックHTML | h1/h2の階層、nav、main、section、article |

### 15-5. お問い合わせAPI仕様

```typescript
// app/api/contact/route.ts
import { z } from 'zod'

const contactSchema = z.object({
  name:    z.string().min(1).max(50),
  company: z.string().min(1).max(100),
  email:   z.string().email(),
  phone:   z.string().optional(),
  type:    z.enum(['dx-consulting', 'web-marketing', 'other']),
  message: z.string().min(10).max(2000),
})

export async function POST(request: Request) {
  const body = await request.json()
  const parsed = contactSchema.safeParse(body)

  if (!parsed.success) {
    return Response.json({ error: 'Validation failed' }, { status: 400 })
  }

  // Resendでメール送信
  // 送信先: 会社メール（橘大輔）
  // 送信元: no-reply@ekusid.co.jp

  return Response.json({ success: true })
}
```

### 15-6. OGP / SNS共有設定

```typescript
// app/layout.tsx
export const metadata = {
  metadataBase: new URL('https://ekusid.co.jp'),
  title: {
    default: '合同会社Ekusid | 不動産×DX×Webマーケティング',
    template: '%s | Ekusid',
  },
  description: 'Ekusidは、不動産業界の知見とITを融合したDXパートナーです。',
  openGraph: {
    type: 'website',
    locale: 'ja_JP',
    siteName: '合同会社Ekusid',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
  },
}
```

---

## CHAPTER 16｜今後の拡張案

### Phase 2（公開後 3〜6ヶ月）

| 施策 | 目的 | 優先度 |
|---|---|---|
| 実績・事例ページ追加 | 信頼性向上 / SEO強化 | **高** |
| AI相談ページ（cross）本実装 | CV増加 / 差別化 | **高** |
| ブログ記事 月4本体制 | SEO / AIO流入獲得 | **高** |
| FAQページ | 離脱防止 / LLM学習素材 | 中 |
| llms.txt 設置 | AIクローラー対応 | 中 |

### Phase 3（公開後 6〜12ヶ月）

| 施策 | 目的 | 優先度 |
|---|---|---|
| 採用ページ | 人材採用 | 中 |
| パートナーページ（cross 他） | 信頼性・サービス拡張 | 中 |
| ホワイトペーパーDL機能 | リードナーチャリング | 中 |
| 質問ログ分析ダッシュボード | 顧客向けサービス強化 | 中 |
| 英語対応（i18n） | 海外展開の布石 | 低 |

### AIO対応ロードマップ

```
Phase 1: 基盤構築
├── 構造化データ（Schema.org）実装
├── FAQコンテンツ充実
└── E-E-A-T強化（代表橘大輔の専門性・実績の明示）

Phase 2: AIO対応強化
├── AI相談ページ導入（cross連携）
├── 質問ログから「よく聞かれること」をFAQ化
└── AIO最適化コンテンツの継続制作

Phase 3: AIエージェント対応
├── llms.txt の設置
├── MCP対応 API 設計
└── AIエージェントからのアクセスを意識したコンテンツ構造
```

---

## 設計書サマリー

| 項目 | 方針 |
|---|---|
| **会社** | 合同会社Ekusid / 代表: 橘 大輔 |
| **ブランドポジション** | 不動産×DX×Webを三位一体で提供する唯一のパートナー |
| **デザイン思想** | 余白・ミニマル・信頼・テクノロジーを体現するBtoB高級感 |
| **カラー** | White 75% / Navy `#0F2747` / Emerald `#12B886` |
| **コピートーン** | 知性的・誠実・簡潔。誇大表現なし |
| **技術スタック** | Next.js 14 / TypeScript / Tailwind CSS / Framer Motion |
| **SEO/AIO** | キーワードクラスター × 構造化データ × AI相談ページ |
| **CV設計** | 全ページから最短2タップでお問い合わせへ |
| **拡張性** | Phase別ロードマップで事業成長に合わせてサイトも成長 |
