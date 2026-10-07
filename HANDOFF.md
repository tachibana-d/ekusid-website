# Ekusid プロジェクト引き継ぎ書

作成日: 2026-10-07
目的: CodexからClaude Codeへ移行するための状態記録

## 1. 正式な会社情報

- 正式名称: 株式会社Ekusid
- 英文表記: Ekusid Inc.
- 代表取締役: 橘 大輔
- 設立登記予定日: 2026年10月23日
- 事業: 不動産会社向け Code X 導入・活用コンサルティング

「合同会社Ekusid」は過去の案・古い情報であり、現在の正式情報ではありません。AGENTS.md、DESIGN_SPEC.md等に残る表記は未修正で、後日安全に確認・修正する対象です。

## 2. プロジェクトの目的

株式会社Ekusidのコーポレートサイト、SUUMO関連デモ、事業計画書、会社案内、営業資料、生成素材を管理します。

中心事業は、不動産会社の業務フローにCode X・AIを組み込み、集客から契約までの業務を一気通貫で支援するコンサルティングです。

支援領域:

1. 業務効率化・コスト削減支援
2. 集客・マーケティング支援

Code Xの使い方を教えるだけではなく、業務診断、導入設計、構築、研修、運用、定着、継続改善まで伴走します。

## 3. 現在までに完了した作業

### コーポレートサイト

- Next.js App Routerベースのサイトを構築・更新。
- 会社概要、代表者、創業背景、MVV、サービス、強み、ブログ、問い合わせ導線を整備。
- Code X・AIを使った不動産会社向け業務改善・集客支援へ事業表現を更新。
- 代表者プロフィール画像、円形表示、トリミング、白背景を調整。
- ヘッダー・フッターのロゴ、Hero、背景モーション、ブログカード、FAQ、CTAを更新。
- SUUMO掲載準備AIデモを、募集図面から掲載準備データを確認する画面へ更新。
- SUUMO反響対応AIデモを、問い合わせ解析、物件提案、初期費用概算、返信メール案、確認フローを含むデモへ拡張。

### 事業計画書・資料

- Google Slidesの全体デザインをWhite / Navy / Emeraldの統一トーンに整理。
- 事業概要をCode X導入・活用コンサルティングへ統合。
- 「業務効率化・コスト削減」と「集客・マーケティング」の2領域に整理。
- スライド1へ会社HP（https://ekusid.com）の高解像度QRコードを配置。
- 売上計画、資金調達、資金繰り、KPI、成長ロードマップ、P&Lを整理。
- 市場規模ページを国土交通省等の一次資料に基づく内容へ更新。
- 市場規模ページの内容:
  - 132,291業者 / 国内の宅地建物取引業者数 / 2025年3月末時点
  - 約60% / DX導入で効果を実感
  - 2〜6割削減 / 書面電子化による書類作成時間
  - 各カードに国土交通省の出典を掲載
- 契約書・重要事項説明書等はAI完全自動化ではなく、作成補助・下書き・転記整理・人の最終確認を前提に整理。

## 4. 現在作業中の内容

現在の作業ツリーには、次の既存変更が残っています。作成時点ではいずれも未commitです。

変更済み:

- CLAUDE.md
- app/about/page.tsx
- app/layout.tsx
- app/suumo/page.tsx
- cashflow-slide.svg
- components/suumo-response/SuumoResponseDemo.tsx
- components/suumo/SuumoTestPanel.tsx

未追跡:

- HANDOFF.md
- .codex-build/
- app/api/suumo-response-before/
- app/suumo-response-before/
- cashflow-slide-current.svg
- components/layout/SiteChrome.tsx
- components/suumo-response-before/
- data/
- lib/suumo-response-before/
- output/
- public/ekusid-qr.png
- public/ekusid-qr.svg
- scripts/create_company_profile.html
- scripts/create_company_profile_pdf.py
- scripts/qr-ekusid.png
- tmp/
- 会社HP_QRコード.png
- 会社HP_QRコード.svg

上記はGitHubへ保存済みとは限りません。特に今回のCLAUDE.md、HANDOFF.md、未commitの変更、未追跡ファイルは、現在のGitHubバックアップに含まれていません。

## 5. 未完了タスク

- 未コミット変更をWebサイト、SUUMO、事業計画書素材、生成物に分類する。
- 秘密情報を確認してからcommit対象を決める。
- npm run lintを実行する。
- npm run buildを実行する。
- SiteChrome導入後の全ページ、レスポンシブ、Header/Footer、問い合わせ導線を確認する。
- SUUMOデモの新旧ページ、APIルート、3物件表示、画像API、確認モーダルを確認する。
- SUUMO旧版コード、旧版データ、output、tmp、.codex-buildの整理方針を決める。
- 生成物をGit管理するか、再生成用ソースだけを管理するか決める。
- 株式会社 / 合同会社の古い表記を、安全な範囲で確認・修正する。
- 最新Google Slidesと旧デッキの版を整理する。
- 市場規模ページの国土交通省資料について、正式URL・該当ページ・面談用説明を整理する。
- 現行サイト、事業計画書、創業計画書PDFの会社情報を突合する。

自動testスクリプトはありません。主な検証手段はlint、build、目視確認です。

## 6. Google Slidesの状態

最新版の事業計画書:

https://docs.google.com/presentation/d/1p4LdNYkV7-bJVyrbj4c7HLVS-oku61Ig11gomNJlrpg/edit

デッキID:

1p4LdNYkV7-bJVyrbj4c7HLVS-oku61Ig11gomNJlrpg

旧デッキ:

- 1CAXxiPPmTzHPNs9gwf6u4v5BTXKserHT
- 12KODeav98xD4HM0aM250wlSjMDdejQocW8BxFJLDwRA

最新版と旧版を混同しないでください。Google Slidesはin-app browserで操作する方針です。

市場規模ページ:

- スライド12
- URL上のスライドID: id.p11

Google Slidesの変更履歴、複製、バックアップを重視し、修正前に戻せる状態を維持します。既存デザイン、配色、フォント、余白、ページサイズを大きく変更しません。

## 7. Gitの状態

### ブランチ

- repository: /Users/tachibanadaisuke/works/ekusid
- current branch: codex/profile-photo-pure-white
- HEAD: ce7cc14 fix: restore page flow and space support CTA
- upstream: 設定されていない

### Remote

- origin: https://github.com/tachibana-d/ekusid-website.git
- suumo-demo: https://github.com/tachibana-d/suumo-ai-listing-demo.git
- suumo-response-backup: https://github.com/tachibana-d/suumo-response-ai-demo.git
- business-plan-backup: https://github.com/tachibana-d/ekusid-business-plan.git

既存remoteは削除・変更・上書きしません。

事業計画書関連の初回バックアップコミットはf426681です。ただし、現在の未commit変更、未追跡ファイル、今回作成したCLAUDE.mdとHANDOFF.mdがGitHubへ保存されたことを意味しません。

### 直近の重要コミット

- ce7cc14: fix: restore page flow and space support CTA
- 44cc5fb: style: add spacing above support plan CTA
- 5f4fd5d: style: use pure white portrait background
- e7dd524: feat: add representative profile photo
- 3e48fd9: feat: add contact faq and response guidance
- f865470: feat: enhance hero technology motion
- 1e957b3: content: align site with Code X business model
- f426681: feat: add business plan generation assets

## 8. 環境変数

値は記載しません。コード上で確認できる環境変数名:

- GOOGLE_SERVICE_ACCOUNT_EMAIL
- GOOGLE_PRIVATE_KEY
- OPENAI_API_KEY
- OPENAI_MODEL
- RESEND_API_KEY

主な利用箇所:

- lib/suumo/sheets-reader.ts
- lib/suumo/ai-client.ts
- app/api/contact/route.ts

.gitignoreの状態:

- .env.local、.env*.localはignore対象
- .envは現在明示的にignoreされていない
- *.pemはignore対象
- .vercelはignore対象

## 9. 技術・外部サービス

- Next.js 14.2.30
- React 18
- TypeScript 5
- Tailwind CSS v3
- Framer Motion v12
- React Hook Form
- Zod
- Lucide React
- Resend
- Sharp
- Python、pypdf、reportlab
- Google Slides / Google Drive
- Google Sheets用サービスアカウント認証
- OpenAI API
- GitHub
- Vercel

主なコマンド:

- npm run dev
- npm run build
- npm run start
- npm run lint

## 10. 重要ファイル

- app/layout.tsx: ルートレイアウト、フォント、メタデータ、共通Chrome
- app/about/page.tsx: 会社概要、代表者、所在地、設立日、資格
- app/services/page.tsx: サービス一覧
- app/services/dx-consulting/page.tsx: Code X導入・活用支援
- app/services/web-marketing/page.tsx: 集客・マーケティング支援
- app/api/contact/route.ts: Resendを使う問い合わせAPI
- app/api/suumo/process/route.ts: SUUMO処理API
- app/api/suumo-response/image/route.ts: 反響対応デモ画像API
- components/layout/SiteChrome.tsx: Header、main、Footerの共通ラッパー
- components/ui/AnimatedSection.tsx: アニメーションラッパー
- components/suumo/SuumoTestPanel.tsx: SUUMO掲載準備AIデモ
- components/suumo-response/SuumoResponseDemo.tsx: SUUMO反響対応AIデモ
- lib/suumo/: SUUMO抽出・比較・AI・Sheets関連ロジック
- lib/suumo-response/demo-data.ts: 反響対応デモデータ
- scripts/fill_startup_plan.py: 創業計画書PDF生成
- scripts/fill_startup_plan_v2.py: 改良版PDF生成
- scripts/fix_ekusid_pptx.py: PPTX XML修正
- cashflow-slide.svg: 資金繰りスライド素材
- revenue-chart-corrected.svg: 売上グラフ修正版
- revenue-chart-updated.svg / .png: 売上グラフ更新版
- 会社HP_QRコード.svg / .png: 会社HP用QR素材
- DESIGN_SPEC.md: 旧設計書
- AGENTS.md: 既存指示ファイル
- CLAUDE.md: Claude Code恒常ルール
- HANDOFF.md: この移行時点の状態記録

## 11. 過去のCodex会話で決定した重要事項

- Google SlidesはChromeの別タブではなくin-app browserで作業する。
- 既存スライドのデザイン、配色、フォント、余白、ページサイズを維持する。
- 左上の英語見出し、タイトル、タイトル下のエメラルド線、文字サイズをスライド間で統一する。
- 文字の重なり、見切れ、スライド外へのはみ出しを避ける。
- Code Xは単なる研修・ツール提供ではなく、不動産実務への導入、構築、運用、定着まで伴走する。
- Code Xの専門実装は必要に応じて提携IT企業・外部パートナーと連携する。
- 契約書類・重要事項説明書は、人による最終確認を前提にする。
- 市場規模は根拠不明な2.5兆円・約8万社等を使わず、一次資料を優先する。
- 既存remoteを変更しない。
- git add .を使わず、対象ファイルを明示的に追加する。
- 既存変更や未追跡ファイルをユーザー確認なしに削除しない。
- 完成PDFより、再生成・再編集に必要なソースと素材を優先してバックアップする。

## 12. 次に行うGit操作

移行前に次の順で確認してください。

1. git status --short --branch
2. git diff
3. git diff --check
4. 秘密情報スキャン
5. Webサイト、SUUMO、事業計画書素材、生成物を分類
6. 不要な一時ファイルを削除する場合はユーザー確認を取る
7. 明示的なファイル指定でstage
8. git diff --cached --name-only
9. git diff --cached --check
10. ユーザー確認後にcommit
11. ユーザーが指定した場合のみbusiness-plan-backup等へpush

この時点ではcommit・pushは未実施です。
