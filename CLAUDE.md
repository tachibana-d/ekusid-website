# 株式会社Ekusid — Claude Code 開発ルール

## 1. 恒常的な会社情報と引き継ぎ

株式会社Ekusid（代表: 橘 大輔）のコーポレートサイト、SUUMO関連デモ、事業計画書・会社案内用素材を管理するリポジトリです。

- 正式名称: 株式会社Ekusid
- 英文表記: Ekusid Inc.
- 設立登記予定日: 2026年10月23日
- 代表取締役: 橘 大輔
- 事業: 不動産会社向け Code X 導入・活用コンサルティング

「合同会社Ekusid」は過去の案・古い情報です。現在の会社情報として採用・再出力しないでください。AGENTS.md、DESIGN_SPEC.md等に残る古い表記は、ユーザー確認なしに一括修正せず、必要な修正箇所を先に報告してください。

作業開始時には必ずHANDOFF.mdを読み、記載された2026年10月7日時点の状態を実際のGit状態と照合してください。

## 2. 現在の事業方針

中心事業は「不動産会社向け Code X 導入・活用コンサルティング」です。

支援領域:

1. 業務効率化・コスト削減支援
2. 集客・マーケティング支援

Code X・AIを単に教えるのではなく、不動産会社の実際の業務フローを確認し、集客、問い合わせ対応、物件提案、初期費用概算、申込、契約書類作成、契約までへ組み込み、導入・構築・運用・定着まで伴走します。

法務・契約関連の書類はAI完全自動化と表現しません。「作成補助」「下書き作成」「必要情報の転記・整理」とし、人による最終確認を前提にしてください。

## 3. 作業前の確認

変更前に必ず以下を確認してください。

- git status --short --branch
- git diff
- 現在のbranch
- git remote -v
- HANDOFF.md
- AGENTS.md
- 必要に応じてDESIGN_SPEC.md

既存の未コミット変更・未追跡ファイルはユーザー作業の可能性があるため、確認せずに破棄・整理・削除しないでください。

## 4. Git / GitHubルール

- 既存remoteを勝手に変更・削除・上書きしない。
- origin、suumo-demo、suumo-response-backup、business-plan-backupを変更しない。
- git add .は使用せず、対象ファイルを明示的にstageする。
- git reset --hard、git checkout --、広範囲の削除で既存変更を破棄しない。
- commit・pushはユーザーが明示的に依頼した範囲だけで行う。
- output、tmp、.codex-build、旧版コード、生成画像・PDF・PPTXを一括commitしない。
- local commit、remote追跡ブランチ、push結果を分けて確認する。

## 5. 秘密情報

APIキー、アクセストークン、パスワード、秘密鍵、サービスアカウント情報、認証情報の値を表示・commit・外部送信しないでください。

コード上で確認されている環境変数名:

- GOOGLE_SERVICE_ACCOUNT_EMAIL
- GOOGLE_PRIVATE_KEY
- OPENAI_API_KEY
- OPENAI_MODEL
- RESEND_API_KEY

値そのものは回答・ログ・commitに含めないでください。.envは現在明示的にignoreされていません。.env.local等のlocal環境ファイルもcommitしないでください。

## 6. 技術ルール

- Next.js 14.2.30 / React 18 / TypeScript 5
- Tailwind CSS v3
- Framer Motion v12
- React Hook Form + Zod
- Lucide React
- Resend
- Vercel

サーバーコンポーネントへframer-motionを直接importしないでください。アニメーションはcomponents/ui/AnimatedSection.tsxのラッパーを使用し、新しいクライアントアニメーションはuse clientコンポーネントへ閉じ込めてください。

主なコマンド:

- npm run dev
- npm run build
- npm run start
- npm run lint

自動testスクリプトはありません。完了前の主な検証手段は原則npm run lintとnpm run buildです。

## 7. デザインルール

White / Navy / Emeraldを基本とします。

- Navy: #0F2747
- Navy light: #1a3a6b
- Emerald: #12B886
- Emerald light: #0ca678
- 本文: #222222
- 補助文字: #6B7280
- 境界線: #E5E7EB
- 薄い背景: #F9FAFB

日本語はNoto Sans JP、英語アクセントはInterを基本とし、知性的・誠実・簡潔なトーンを保ちます。既存ページ・既存スライドのデザイン、配色、余白、フォント、レイアウトを大きく変更しないでください。

Google Slidesでは英語見出し、タイトル、エメラルド線、余白、文字サイズをスライド間で統一してください。QRコード、グラフ、スクリーンショットなどの意味を持つ素材をぼかしたり歪めたりしないでください。

## 8. Google Slidesルール

最新版の事業計画書:

https://docs.google.com/presentation/d/1p4LdNYkV7-bJVyrbj4c7HLVS-oku61Ig11gomNJlrpg/edit

旧デッキと混同しないでください。

- 旧デッキ: 1CAXxiPPmTzHPNs9gwf6u4v5BTXKserHT
- 別旧版: 12KODeav98xD4HM0aM250wlSjMDdejQocW8BxFJLDwRA
- 最新版: 1p4LdNYkV7-bJVyrbj4c7HLVS-oku61Ig11gomNJlrpg

Google SlidesはChromeの別タブではなく、利用可能なin-app browserを優先してください。変更履歴・複製・バックアップを重視してください。

市場規模ページはスライド12、URL上のスライドIDはid.p11です。市場規模の数値は、国土交通省等の信頼できる一次資料を優先し、根拠不明の推計値を追加しないでください。

## 9. 禁止事項

- ユーザーの明示なしに既存コード、Google Slides、生成物を削除しない。
- 未追跡ファイルを勝手に削除しない。
- 「合同会社Ekusid」を現在の正式名称として再利用しない。
- APIキー・秘密情報を表示しない。
- 既存remoteを変更しない。
- git reset --hard等で変更を破棄しない。

## 10. 主要ファイル

- app/: Next.jsページとAPI
- components/: レイアウト、セクション、UI、SUUMOデモ
- lib/: ブログ、AI、Sheets、抽出・比較ロジック
- public/: 画像・背景・QR素材
- data/: SUUMO抽出データ
- scripts/: 創業計画書PDF、PPTX、会社概要素材の生成
- output/: 生成済みPDF、PPTX、デモ素材
- DESIGN_SPEC.md: 旧設計書。古い会社形態を含むため最新情報と照合する
- AGENTS.md: 既存ルール。古い会社形態を含む
- HANDOFF.md: CodexからClaude Codeへ移行する2026年10月7日時点の状態記録

## 11. 完了基準

コード変更後は原則として以下を確認してください。

1. git diffとgit diff --check
2. npm run lint
3. npm run build
4. 変更対象ページの目視確認
5. 秘密情報、不要ファイル、既存remoteへの影響確認

会社情報、Google Slidesの版、既存変更の扱い、GitHub保存範囲に不明点がある場合は推測せず、ユーザーへ確認してください。
