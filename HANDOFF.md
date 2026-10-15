# Ekusid プロジェクト引き継ぎ書

作成日: 2026-10-07
目的: Claude Codeをメイン、Codexをサブの開発・レビュー環境として併用するための状態記録

更新基準日: 2026-10-07

## 2026-10-08 追記（Codex）

- OGP画像を、既存のEkusidブランドバナーと白いタイトル・説明パネルを組み合わせた構成へ更新。
- OGP画像は `public/ogp-ekusid.png`、旧画像は `public/ogp-ekusid-original.png` としてロールバック用に保持。
- `app/layout.tsx` と各主要ページのOGP画像サイズを 1733×908 に更新。
- Vercelの既存Ekusid本番プロジェクトへデプロイ済み。公開URL `https://ekusid.com` のOGP画像・メタデータをcurlで確認。
- `npm run lint` は成功。Vercel上の `next build` も成功。
- HP内の表示・メタデータ・デモ表記を `Code X` から `Codex`（Cのみ大文字）へ統一し、OGP画像も更新。
- 変更前の複合OGP画像は `public/ogp-ekusid-code-x.png` としてロールバック用に保持。
- OGP画像から白い説明パネルを除き、青いブランド画像だけの `public/ogp-ekusid-blue.png`（1733×610）へ更新。OGP/Twitterメタデータを切替後、`https://ekusid.com` から画像とタグを確認。
- 青い画像だけをリンクにしたホームページ案内メールを `daisuke318272@gmail.com` へ再送。画像リンク・URLテキストリンクをGmail上で確認。
- 前段では下側のキャッチコピーのみ除去し社名の白文字が残っていたため、`public/ogp-ekusid-blue-v4.png` で右側の白い社名見出しも除去。左側ロゴマークと青い背景は保持。
- Vercel本番へ再デプロイ済み（2026-10-09、deployment `dpl_5ZcMe2hgckRPXYyDvxQFY9bWsC6H`）。公開ホームの `og:image` と `twitter:image` が両方 `https://ekusid.com/ogp-ekusid-blue-v4.png` を指すことをChrome上で確認。寸法2114×744。
- 修正版画像とHPリンクを `daisuke318272@gmail.com` へメール送信し、送信済みメールの宛先・本文・画像URLを確認。

## 2026-10-09 追記（Codex / LINE向け旧OGP画像URLの修正）

- ユーザー提供の志庵のLINEスクリーンショットには、画像下にLINEのタイトル・説明欄が表示されている。画像に埋め込んだ白い見出し帯とは区別する。
- `next.config.mjs` に `beforeFiles` のrewriteを追加。白帯入りの旧画像 `/ogp-ekusid.png`、`/ogp-ekusid-code-x.png` と、廃止済みの6つの `opengraph-image` URLからも、現在の青一色の `/ogp-ekusid-blue-v4.png` を返す。
- 旧画像ファイルはロールバック用にそのまま保持。ページ本文・レイアウト・OGPタイトル・説明は変更していない。既存の本番用ミラー `/private/tmp/ekusid-deploy` には設定ファイルのみ追加反映。
- 本番deployment: `dpl_69HjF5NajnyUokjwAusHoa9gFhZ6`。公開URL `https://ekusid.com` に反映済み。
- 検証: `git diff --check`、`npm run lint`、ローカルとVercelの `npm run build` は成功。8つの旧URLが全てHTTP 200 / image/pngを返し、画像のSHA-256がblue-v4と一致することをローカル・本番で確認。旧URLをChromeで開いて白帯がないことも目視確認。
- LINEが既に保存したプレビュー自体の更新と、ユーザー端末で新しく共有した場合の表示は未確認。LINEのタイトル・説明欄を画像と同じ背景色に変える設定は確認できていない。
- 今回の変更ファイルは `next.config.mjs` と本追記。commit/pushはしていない。今回の配信修正のみ戻す場合は `next.config.mjs` の追加したrewriteを取り除く。

## 2026-10-10 追記（Codex / 元のOGPバナーへ復元）

- ユーザーの意図は「元の青いバナーの社名・ロゴ・背景をそのまま残し、後から加えた下部の白い帯だけを除く」こと。先の `blue-v4` は社名文字まで消していたため、復元対象を `public/ogp-ekusid-original.png`（1672×941）とした。
- ルート、主要各ページ、Twitterの画像メタデータを `/ogp-ekusid-original.png` に統一。旧OGP画像・生成OGP画像の8 URLも同じ元画像へrewriteするよう更新。
- 本番deployment: `dpl_3YPR16TstmJ8kXEU2dfwbqhJMWqW`。`https://ekusid.com/` の `og:image` が元画像を指すことを確認。
- 旧OGP URL 8件がすべてHTTP 200 / image/pngを返し、各画像のSHA-256が元画像と一致することを本番で確認。Vercelのproduction buildも成功。
- LINE側に保存された古い共有プレビューの更新タイミングは未確認。通常の共有URLは `https://ekusid.com/`。
- 変更ファイル: `next.config.mjs`、`app/layout.tsx`、主要6ページのOGPメタデータ、HANDOFF追記。commit/pushは未実施。

## 1. 正式な会社情報

- 正式名称: 株式会社Ekusid
- 英文表記: Ekusid Inc.
- 代表取締役: 橘 大輔
- 設立登記予定日: 2026年10月23日
- 事業: 不動産会社向け Code X 導入・活用コンサルティング

「合同会社Ekusid」は過去の案・古い情報であり、現在の正式情報ではありません。CLAUDE.mdとHANDOFF.mdでは、この旧表記を過去情報として説明するためにのみ使用します。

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

現在の作業ツリーには、今回の5つのcommitに含めなかった未追跡ファイルだけが残っています。

未追跡:

- app/api/suumo-response-before/
- app/suumo-response-before/
- cashflow-slide-current.svg
- components/suumo-response-before/
- lib/suumo-response-before/
- public/ekusid-qr.png
- public/ekusid-qr.svg
- 会社HP_QRコード.svg

`.codex-build/`、`output/`、`tmp/`は`.gitignore`で除外されています。上記の未追跡ファイルは削除せず、旧版・中間素材として保留しています。

移行準備で作成したcommit群はローカルGitに保存済みですが、upstream未設定で、GitHubへpushされていません。

## 5. 未完了タスク

- 未追跡の旧版SUUMOコード、資金繰り別案、QR素材の保管方針を決める。
- npm run lintは実行済みで成功。npm run buildはGoogle Fonts取得失敗のため未完了。
- SiteChrome導入後の全ページ、レスポンシブ、Header/Footer、問い合わせ導線を確認する。
- SUUMOデモの新旧ページ、APIルート、3物件表示、画像API、確認モーダルを確認する。
- SUUMO旧版コード、旧版データ、output、tmp、.codex-buildの整理方針を決める。
- 生成物をGit管理するか、再生成用ソースだけを管理するか決める。
- Claude Code用と会社用Codex用の共同運用手順を確定する。
- 最新Google Slidesと旧デッキの版を整理する。
- 市場規模ページの国土交通省資料について、正式URL・該当ページ・面談用説明を整理する。
- 現行サイト、事業計画書、創業計画書PDFの会社情報を継続的に突合する。
- originへプロジェクト全体を保存するbranchと、用途別backup remoteへ保存する範囲をユーザー確認後に決める。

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
- HEAD: c0b6d1d docs: align Claude Code and Codex handoff state
- upstream: 設定されていない

### Remote

- origin: https://github.com/tachibana-d/ekusid-website.git
- suumo-demo: https://github.com/tachibana-d/suumo-ai-listing-demo.git
- suumo-response-backup: https://github.com/tachibana-d/suumo-response-ai-demo.git
- business-plan-backup: https://github.com/tachibana-d/ekusid-business-plan.git

既存remoteは削除・変更・上書きしません。

事業計画書関連の初回バックアップコミットはf426681です。移行準備で作成したcommit群はローカルで作成済みですが、まだGitHubへ保存されていません。

### 直近の重要コミット

- e553e46: docs: refresh handoff after local commits
- c0b6d1d: docs: align Claude Code and Codex handoff state
- 0229009: docs: update business plan and company profile assets
- 0b0a8b1: feat: update SUUMO response AI demo
- ec1f74a: feat: update SUUMO listing preparation demo
- 155bd0c: feat: update corporate site layout and company profile
- b570690: docs: update company legal name to 株式会社Ekusid
- ec6cb23: docs: prepare project handoff for Claude Code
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

- .env、.env.local、.env*.localはignore対象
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
- DESIGN_SPEC.md: 現行デザイン・会社情報の設計資料
- AGENTS.md: Codexを含む開発ルール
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

## 12. Claude Code・Codex共同運用

- Claude Codeを実装の主体、Codexをレビュー・検証の補助として扱う。
- 同じbranch・同じファイルを同時に編集しない。
- 作業開始時に担当環境、対象ファイル、目的、完了条件を記録する。
- 作業中は他環境で同じファイルを変更せず、完了後にcommit hashと検証結果を共有する。
- 別環境が作業を引き継ぐ際は、まず`git status --short --branch`、`git log --oneline -10`、`git diff`、`git remote -v`を確認する。
- Google Slidesはin-app browserの最新版デッキを基準にし、変更履歴・複製・バックアップを維持する。

## 13. 次に行うGit操作

移行前に次の順で確認してください。

1. git status --short --branch
2. git log --oneline -10
3. git diff
4. git diff --check
5. 秘密情報スキャン
6. 未追跡の旧版素材を削除せず、保留または別管理にする
7. ユーザー確認後、originへ専用branchとしてpushする
8. 用途別remoteへは、必要なcommitだけを分離してpushする
9. GitHub上でcommit、branch、ファイル一覧を確認する

この時点では移行準備のcommit群がローカルに存在し、pushは未実施です。

## 14. 2026-10-09 Codex: サービスページの料金プラン削除と会社PR動画

- `app/services/page.tsx`の月額顧問プラン（4料金カード、費用注記、相談ボタン）を外し、同じ位置に操作可能な会社PR動画プレーヤーを追加。
- 添付動画は無加工で`public/videos/ekusid-pr.mp4`に配置（元動画とSHA-256一致）。
- ESLint成功。ローカルbuildはネットワーク制限でGoogle Fonts取得に失敗したが、Vercel本番buildは成功。
- Vercel本番デプロイ: `dpl_3ga3eQyDRmXH7UdTv6wvasRsUKEn`（2026-10-09、`https://ekusid.com`）。
- commit/pushは未実施。

### 2026-10-09 追記: PR動画の説明文

- `app/services/page.tsx`の動画直下に、映像で紹介する反響対応・書類の作成補助・集客支援を説明する見出しと本文を追加。
- ESLint、TypeScript型チェック、Vercel本番buildは成功。PC幅とスマートフォン幅で掲載位置・改行を確認。
- Vercel本番デプロイ: `dpl_E71CMqHzGFNvHB1x6QQzCo5uVgyw`（`https://ekusid.com/services`）。
- commit/pushは未実施。


## 2026-10-10 Codex: 会社PR動画のQRコード

- `public/ekusid-pr-qr.png` と `public/ekusid-pr-qr.svg` を追加。QRコードのリンク先は本番動画 `https://ekusid.com/videos/ekusid-pr.mp4`。
- PNGは印刷・配布用、SVGは拡大して使う用途向け。Webサイトでの公開にはデプロイが必要。
- 添付元動画と公開用動画のSHA-256は一致。commit/pushおよびデプロイは未実施。
