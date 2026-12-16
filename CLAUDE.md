# 株式会社Ekusid — Claude Code 開発ルール

## 1. 恒常的な会社情報と引き継ぎ

株式会社Ekusid（代表: 橘 大輔）のコーポレートサイト、SUUMO関連デモ、事業計画書・会社案内用素材を管理するリポジトリです。

- 正式名称: 株式会社Ekusid
- 英文表記: Ekusid Inc.
- 設立登記予定日: 2026年10月23日
- 代表取締役: 橘 大輔
- 事業: 不動産会社向け Codex 導入・活用コンサルティング

「合同会社Ekusid」は過去の案・古い情報です。現在の会社情報として採用・再出力しないでください。過去の設計資料や会話記録に旧表記がある場合も、現在情報と混同せず、必要に応じてユーザー確認のうえ修正してください。

「Code X」は旧表記です。正式表記は「Codex」（Cのみ大文字）です。過去の履歴・コミットメッセージの引用を除き、「Code X」を新たに使わないでください。

作業開始時には必ずHANDOFF.mdの冒頭「現在の状態」を読み、実際のGit状態・本番の状態と照合してください。「履歴（Codex期）」以降は古い記録であり、現行の手順として扱わないでください。デプロイを伴う作業の前には、docs/deploy-runbook.mdも読んでください。

共通ナレッジは、必要な情報がある場合に限り、AGENTS.mdの「Ekusid共通ナレッジ」に従って参照してください。

## 2. 現在の事業方針

中心事業は「不動産会社向け Codex 導入・活用コンサルティング」です。

支援領域:

1. 業務効率化・コスト削減支援
2. 集客・マーケティング支援

Codex・AIを単に教えるのではなく、不動産会社の実際の業務フローを確認し、集客、問い合わせ対応、物件提案、初期費用概算、申込、契約書類作成、契約までへ組み込み、導入・構築・運用・定着まで伴走します。

法務・契約関連の書類はAI完全自動化と表現しません。「作成補助」「下書き作成」「必要情報の転記・整理」とし、人による最終確認を前提にしてください。

## 3. 作業前の確認

変更前に必ず以下を確認してください。

- git status --short --branch
- git diff
- 現在のbranch
- git remote -v
- git stash list
- HANDOFF.md（冒頭の「現在の状態」）
- AGENTS.md
- 必要に応じてDESIGN_SPEC.md、docs/deploy-runbook.md
- Codexが作業中でないか（ChatGPT/Codexアプリのプロセス、未コミット・未追跡ファイルの更新時刻）

既存の未コミット変更・未追跡ファイルはユーザー作業の可能性があるため、確認せずに破棄・整理・削除しないでください。件数だけで判断せず、ファイルの内容と更新時刻で確認してください。

## 4. Git / GitHubルール

- 既存remoteを勝手に変更・削除・上書きしない。
- origin、suumo-demo、suumo-response-backup、business-plan-backupを変更しない。
- git add .は使用せず、対象ファイルを明示的にstageする。
- git reset --hard、git checkout --、広範囲の削除で既存変更を破棄しない。
- commit・pushはユーザーが明示的に依頼した範囲だけで行う。ブランチ作成・切り替え、merge、rebase、reset、clean、stashも、依頼された範囲だけで行う。
- output、tmp、.codex-build、旧版コード、生成画像・PDF・PPTXを一括commitしない。
- local commit、remote追跡ブランチ、push結果を分けて確認する。
- pushは、実行前にブランチ・HEAD・remote URL・送信するコミットを確認する。force pushはしない。
- 1つのファイルに複数の目的の変更が混在する場合は、`git apply --cached` で必要な差分だけをstageする（`git add -p` は対話式のため使えない）。
- 作業ブランチは `claude/…`。既存の `codex/…` ブランチ・stashは、承認なしに書き換えない。

## 5. 秘密情報

APIキー、アクセストークン、パスワード、秘密鍵、サービスアカウント情報、認証情報の値を表示・commit・外部送信しないでください。

コード上で確認されている環境変数名:

- GOOGLE_SERVICE_ACCOUNT_EMAIL
- GOOGLE_PRIVATE_KEY
- OPENAI_API_KEY
- OPENAI_MODEL
- RESEND_API_KEY
- CONTACT_FROM_EMAIL
- CONTACT_TO_EMAIL
- ENABLE_SUUMO_API

値そのものは回答・ログ・commitに含めないでください。.env、.env.local等のlocal環境ファイルはcommitしないでください。

Vercelの環境変数は、確認・追加・変更・削除をユーザーの明示依頼なしに行わないでください（`vercel env pull` は値をファイルに書き出すため使用しない）。本番に各変数が設定されているかは、HANDOFF.mdでは「未確認」の項目があります。`ENABLE_SUUMO_API` を `true` にすると、認証なしのSUUMO関連APIが動作するため、勝手に設定しないでください。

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
- DESIGN_SPEC.md: 現行デザイン・会社情報の設計資料
- AGENTS.md: Codexを含む開発ルール
- HANDOFF.md: Claude CodeとCodexへ共有する状態記録（冒頭の「現在の状態」が最新。以降は履歴）
- docs/deploy-runbook.md: 本番確認・保全・デプロイ・ロールバックの手順書（未検証の箇所は「要検証」と明記）
- ~/works/backups/: 本番ソースなどの永続バックアップ（変更・上書き禁止。`.vercel` が残っているものがあるため、デプロイ元にしない）

## 11. 完了基準

コード変更後は原則として以下を確認してください。

1. git diffとgit diff --check
2. npm run lint
3. npm run build
4. 変更対象ページの目視確認
5. 秘密情報、不要ファイル、既存remoteへの影響確認

本番に影響し得る変更では、上記に加えて、ビルドのルート一覧とdocs/deploy-runbook.mdの確認項目（SUUMO関連ページ・APIの状態、既存の動画・フォーム・ブログ・OGPの維持）を確認してください。

会社情報、Google Slidesの版、既存変更の扱い、GitHub保存範囲に不明点がある場合は推測せず、ユーザーへ確認してください。

## 12. 作業対象プロジェクトの限定とCodexとの共同作業

- 作業対象は `~/works/ekusid` のみです。`exponential`、`ekusid-crm`、`meishi-manager`、`meeting-recorder` など、他のプロジェクトは、ユーザーの明示依頼がない限り、読み取りも変更もしないでください（Vercelの別プロジェクトの `.vercel` も同様）。例外として、`~/works/ekusid-knowledge/INDEX.md` と、INDEXから明示的に参照される必要なファイルに限り、会社情報・事業方針・開発ルールなどの確認が必要な場合のみ、読み取りを可とします。共通ナレッジの内容を、このリポジトリのルール（Git安全ルール・Vercel本番保護ルール）より優先しないでください。共通ナレッジ本体は、ユーザーの明示依頼がない限り編集しません。
- Codex（ChatGPTアプリ）が同じリポジトリで作業している場合があります。同じファイルを同時に編集しないでください。編集の前後に `git status --short --branch`、`git log --oneline -5`、`git diff` を確認し、HEADやファイルが作業中に変わっていないかを確かめてください。
- Codex由来と見られる未追跡・未コミットのファイルには触れないでください（内容の確認は可、変更・削除・stage・commitは不可）。
- 予期しない変更・競合・危険な状態を見つけたら、編集せずに停止して報告してください。
- 未コミット変更・未追跡ファイル・stashは、ユーザーの作業として保護します。破棄・整理・上書き・適用・削除は、ユーザーの承認なしに行いません。HANDOFF.mdのCodex期の追記は、削除・改変しません。

## 13. 本番デプロイ・ロールバック

- **本番（https://ekusid.com、Vercelプロジェクト `ekusid`）へのデプロイは、毎回、ユーザーの明示承認を得てから実行します。** 以前の承認を、別のデプロイに流用しません。
- 承認を求めるときは、実行前に、デプロイ元、現在のProduction ID、差分、リスク、検証結果、ロールバック先を提示します。
- **現在の本番は、ユーザーが意図的に公開した状態であり、正常として扱います。** 勝手にロールバックしません。異常の疑いがあっても、まず報告し、承認を待ちます。
- **リポジトリ直下（`~/works/ekusid`）、`/private/tmp`、`~/works/backups/` 内のコピーから、承認なしにデプロイしません。** `/private/tmp` は再起動やmacOSの更新で消えるため、永続的なデプロイ元・保存場所として使いません。
- 古いバックアップ・ディレクトリ・Previewからのデプロイは禁止です（フォーム修正の消失、SUUMO APIの再公開、最新の動画の消失などが起きます）。`.vercel` が `ekusid` に接続されているディレクトリは、HANDOFF.mdの「`.vercel` と誤デプロイのリスク」を参照してください。
- `--prebuilt` は、古い `.vercel/output` を使う危険があるため、検証と承認なしに使いません。
- デプロイ前に、現在のProduction IDをHANDOFF.mdの記載と照合します。違っていれば停止して報告します。
- デプロイ後は、読み取り（GET）のみで確認し、異常があれば報告して停止します（追加のデプロイやロールバックを自動で行いません）。
- 旧Productionへ戻す場合は、戻した後のSUUMOデモページ・APIの公開状態、フォーム、動画を必ず確認します（戻し先ごとに状態が違います）。
- 手順の詳細は docs/deploy-runbook.md を参照してください。同書の「要検証」の手順は、確定した手順として扱いません。
- 本番に影響する操作（デプロイ、ロールバック、環境変数・ドメイン設定の変更、`.vercel` の変更）は、実行前に、差分とリスクを提示します。

## 14. SUUMO関連ページ・API

- 現在、`/suumo` と `/suumo-response` は本番で公開されています（ユーザーは不要なページと判断済み。削除・非公開化の方法とタイミングは、ユーザーが個別に決めます）。`/suumo-response-before` は非公開で、旧版は別リポジトリ `ekusid-suumo-response-before` で管理します。
- SUUMO関連のページ・APIを、ユーザーの指示なしに、追加・削除・公開・非公開化・環境変数の変更・ガードの変更で扱いません。状態は、HANDOFF.mdに記録します。
- SUUMO APIには認証がありません（`/api/suumo/process` はOpenAI・Googleを呼ぶ処理）。コードの `ENABLE_SUUMO_API` のガードに頼り、`true` にしないでください。本番のAPIへのPOSTは実行しません。
- SUUMO旧版（`*-before`）のディレクトリは、このリポジトリにcommitしません。
- デプロイでSUUMO関連の状態が変わる場合（公開される・されなくなる）は、デプロイ前に必ずユーザーへ明示します。
