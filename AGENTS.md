# Ekusid コーポレートサイト

## モデル使い分け

| タスク | 使用モデル |
|---|---|
| 設計・方針検討・構成考案・レビュー | `Codex-opus-5` |
| コーディング・ファイル編集・細かい実装作業 | `Codex-sonnet-4-6` |

株式会社Ekusid（代表: 橘 大輔）のコーポレートサイト。Next.js 14 App Router + TypeScript + Tailwind CSS で構築。Vercel にデプロイ済み。

## 開発環境の役割分担

- Claude Codeをメインの開発・実装環境とする。
- Codexをサブの開発・レビュー・検証環境とする。
- 会社用ChatGPTアカウントのCodexへ移行するまでは、現在のCodex作業状態をHANDOFF.mdで共有する。
- Claude CodeとCodexで同じファイルを同時編集しない。作業開始前にbranch、status、diff、remoteを確認し、作業担当と対象範囲を明示する。
- 作業完了時は、変更ファイル、commit、未完了事項、検証結果をHANDOFF.mdまたは作業メッセージへ記録する。

作業開始時は、CLAUDE.mdとHANDOFF.mdも確認してください。会社情報、事業方針、Google Slidesの最新版、未追跡ファイルの扱いは、これらの資料と実際のGit状態を照合して判断します。

## Ekusid共通ナレッジ

共通ナレッジの入口は `/Users/tachibanadaisuke/works/ekusid-knowledge/INDEX.md` です。会社情報・事業方針・開発ルールなど、作業に必要な場合のみINDEXを参照し、関連するMarkdownファイルだけを読み込んでください。公式サイト固有の開発ルール、Git安全ルール、Vercel本番保護ルールを優先します。共通ナレッジ本体は参照専用とし、明示的な依頼がない限り編集しないでください。無関係なプロジェクトを探索しないでください。

## コマンド

```bash
npm run dev    # 開発サーバー起動（localhost:3000）
npm run build  # プロダクションビルド
npm run lint   # ESLint
```

## 技術スタック

- **フレームワーク:** Next.js 14 (App Router)
- **言語:** TypeScript 5
- **スタイリング:** Tailwind CSS v3（カスタムトークンあり）
- **アニメーション:** Framer Motion v12
- **フォーム:** React Hook Form + Zod
- **アイコン:** Lucide React
- **フォント:** Inter + Noto Sans JP（`next/font/google`）
- **メール送信:** `/app/api/contact/route.ts`（Resend 想定）
- **デプロイ:** Vercel

## ディレクトリ構成

```
app/                    # Next.js App Router ページ
  layout.tsx            # ルートレイアウト（Header/Footer/フォント/メタデータ）
  page.tsx              # TOPページ
  about/page.tsx
  services/page.tsx
  services/dx-consulting/page.tsx
  services/web-marketing/page.tsx
  blog/page.tsx
  blog/[slug]/page.tsx
  contact/page.tsx
  privacy/page.tsx
  api/contact/route.ts  # お問い合わせ API

components/
  layout/               # Header, Footer
  sections/             # TOPページセクション（Hero, About, Services, Strength, Message, ContactCta）
  ui/                   # 汎用UIコンポーネント
    AnimatedSection.tsx # Framer Motion ラッパー（"use client"）
    AnimatedHeroImage.tsx
    SectionLabel.tsx
  forms/
    ContactForm.tsx

lib/
  blog-posts.ts         # ブログ記事データ

public/                 # 画像（webp形式）
```

## デザイントークン（Tailwind カスタム設定）

```
カラー:
  navy              #0F2747（メインカラー）
  navy-light        #1a3a6b
  emerald           #12B886（アクセントカラー）
  emerald-light     #0ca678
  text-primary      #222222
  text-gray         #6B7280
  border-base       #E5E7EB
  bg-light          #F9FAFB

コンテナ: max-w-container（1200px）
角丸: rounded-card（16px）、rounded-btn（12px）
シャドウ: shadow-card、shadow-card-hover、shadow-btn
```

## アニメーションルール（重要）

**page.tsx などサーバーコンポーネントに `framer-motion` を直接インポートしてはいけない。**
Next.js 14 のサーバーコンポーネントでは `motion` が動作せず、prerender エラーになる。

必ず `components/ui/AnimatedSection.tsx` のラッパーを使う:

```tsx
import { AnimatedSection, AnimatedGroup, AnimatedItem, AnimatedHoverCard } from "@/components/ui/AnimatedSection";

// フェードアップ単体
<AnimatedSection delay={0.2}>...</AnimatedSection>

// スタガー（連続フェードアップ）
<AnimatedGroup>
  <AnimatedItem>...</AnimatedItem>
  <AnimatedItem>...</AnimatedItem>
</AnimatedGroup>

// ホバーエフェクト付きカード
<AnimatedHoverCard>...</AnimatedHoverCard>
```

新たにクライアントアニメーションが必要な場合は、`"use client"` なコンポーネントを `components/ui/` に追加してそこに閉じ込める。

## コンポーネントパターン

### セクションラベル
```tsx
import SectionLabel from "@/components/ui/SectionLabel";
<SectionLabel>ABOUT EKUSID</SectionLabel>
```
エメラルドグリーン / 大文字 / 細いletterSpacing。

### セクション構造
```tsx
<section className="py-20 md:py-32">
  <div className="max-w-container mx-auto px-6 md:px-10">
    <SectionLabel>LABEL</SectionLabel>
    <h2>見出し</h2>
    ...
  </div>
</section>
```

### カード
```tsx
<div className="bg-white rounded-card border border-border-base p-8
  shadow-card hover:shadow-card-hover hover:border-emerald
  hover:-translate-y-1 transition-all duration-300">
```

### ボタン（Primary）
```tsx
<button className="inline-flex items-center gap-2 px-6 py-3.5
  bg-navy text-white rounded-btn text-[15px] font-medium
  transition-all duration-300 hover:bg-navy-light hover:shadow-btn hover:-translate-y-0.5">
```

## ブランドルール

- カラー比率: White 75% / Navy / Emerald
- トーン: 知性的・誠実・簡潔。誇大表現（「最安値」「No.1」）は使わない
- 積極的に使う言葉: 「共に」「伴走」「成果」「進化」「課題」「仕組み」
- フォント: 日本語 → Noto Sans JP、英語アクセント → Inter

## お問い合わせフォームのバリデーション

`app/api/contact/route.ts` で Zod スキーマを使用:
- name（必須）、company（必須）、email（必須・email形式）、phone（任意）
- type: `'dx-consulting' | 'web-marketing' | 'other'`（必須）
- message（必須・10〜2000文字）
