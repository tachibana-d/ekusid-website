# Ekusid プロジェクト引き継ぎ書

> **最新の状態は、この直下の「現在の状態（2026-11-04）」を参照してください。**
> 「履歴（Codex期）」以降は、2026-10-07〜10-10のCodex期の記録をそのまま残したものです。
> ブランチ・HEAD・push状況・`/private/tmp` のパス・OGP方針など、**古い情報を含みます。現行の手順や現在の状態として扱わないでください。**

## 現在の状態（2026-11-04）

確認日時: 2026-11-04 21:30台（JST）。確認は読み取り専用で行い、未確認の事項は「未確認」と明記しています。

**2026-11-04更新**: GA4導入（`G-L72662SNLL`）、プライバシーポリシー更新をデプロイ。コミット `40804ba`、Production ID `dpl_Db3pmHWX6TWYbTMTqSRrvJXU9Sf9`。autoAssign OFFのまま、promote後も `false` を確認済み。詳細は「16. 2026-11-04 GA4デプロイ」に記載。

### 1. 要点

- **現在の本番HP（https://ekusid.com）は、ユーザーが2026-11-04に承認・デプロイしたもので、正常な状態として扱う。** 以前の本番などへ、勝手に戻さない（ロールバックは、ユーザーの明示承認があるときだけ）。
- 現在の本番は、コミット `40804ba`（`feat(analytics): add Google Analytics 4`）をビルドした結果と一致している。
- 現在の本番ソースの**永続保存用コピーは、2026-10-15に作成済み**（`~/works/backups/ekusid-production-source-2026-10-15-FSmSto-9b6b611/`。下記8）。今回の変更（GA4・プライバシーポリシー）はコミット `40804ba` に含まれており、GitHubリポジトリに保存済み。
- SUUMOのデモ2ページ（`/suumo`、`/suumo-response`）は、現在**公開されている**。ユーザーにとって不要なページと確認されているが、今回は削除・非公開化を行わず、状態の記録のみとする。
- Codex（ChatGPTアプリ）が同じリポジトリで作業している。同時編集に注意する。
- **Claude Codeの権限設定とGit運用ルールは、2026-10-20に更新済み（下記「14. Claude Code権限設定とGit運用（2026-10-20）」）。本番HPの保護方針は従来どおり維持する。**

### 2. 本番環境

| 項目 | 内容 |
|---|---|
| 本番URL | https://ekusid.com （別名: https://ekusid.vercel.app、https://ekusid-ekusid.vercel.app） |
| Vercelプロジェクト | `ekusid`（組織 `ekusid`、ログインアカウント `tachibana-d-8011`） |
| **現在のProduction ID** | **`dpl_Db3pmHWX6TWYbTMTqSRrvJXU9Sf9`**（2026-11-04 21:20:11 JST作成、Ready。promote済み） |
| デプロイURL | https://ekusid-h4oxh13e9-ekusid.vercel.app |
| デプロイ方式 | Vercel CLIによる手動デプロイ（ユーザー申告では、GitHub連携なし。**GitHubへpushしても本番は更新されない**） |
| 10月15日のデプロイ元ディレクトリ | 以前の調査で **`/private/tmp/ekusid-release.DFzqux`** と特定済み（デプロイされたソースファイル92件との照合による）。**このフォルダが現在も存在するかは未確認**。`/private/tmp` は消えることがあるため、永続的な保存先として扱わない |
| `autoAssignCustomDomains` | **`false`**（2026-10-19に確認。今回は再確認していない）。デプロイと公開切り替え（promote）は別工程で、それぞれ明示承認が必要。手順は `docs/deploy-runbook.md` を参照 |

直近のProductionデプロイ履歴（古い順）:

| 日時（JST） | Production ID | 内容 |
|---|---|---|
| 2026-10-10 19:23 | `dpl_7mocpx2Uo92DMGfFNYQSNonxCGWn` | 問い合わせフォームの実送信対応 |
| 2026-10-10 20:45 | `dpl_CrfsEUKjAY3efKkFh8qYdGU3zdpn` | SUUMO API 3本の公開停止版 |
| 2026-10-12 09:55 | `dpl_6LW1sKgVYWMaYpbzV6uPx2g7RviT` | ロゴ・OGP・ブログ修正版（HP改善版） |
| 2026-10-15 13:29 | `dpl_FSmStoNMLrUUSQqmRXoh4yrFPXAY` | 会社紹介動画・SUUMOデモ動画追加版 |
| **2026-11-04 21:20** | **`dpl_Db3pmHWX6TWYbTMTqSRrvJXU9Sf9`** | **現在**。GA4導入・プライバシーポリシー更新（下記16） |

10月14日には、Previewデプロイが2件ある（内容は未確認）。

### 3. 10月15日のデプロイで追加・変更された機能

GitHubの `9b6b611`（`feat(site): publish updated videos and isolate dev build`、2026-10-15 16:10に作成・push済み）に含まれる変更と、本番の表示が一致している。

- **会社紹介動画**: `/about` に「会社紹介動画」セクションを追加（`/videos/ekusid-pr.mp4`、音声付き、約16MB）。
- **SUUMO反響対応の紹介動画**: `/services` の動画セクションを「反響対応デモ動画」に変更（`/videos/ekusid-hero-demo-original.mp4`、約32MB。以前は会社PR動画を表示していた）。
- 開発用ビルドの分離（`next.config.mjs` の `distDir`、`tsconfig.json`、`.gitignore` の `/.next-dev/`）。本番の表示への影響はない。
- 既存のHPデザイン・機能（問い合わせフォーム、ブログ、OGP、ロゴなど）は維持されている。

### 4. 本番HPの主要機能（現在）

- 主要ページ: `/`、`/about`、`/contact`、`/services`、`/services/dx-consulting`、`/services/web-marketing`、`/blog`、`/privacy`。
- **問い合わせフォーム**: `/api/contact` に送信する実装（Resend。ドメイン認証はVerified。2026-10-10にテスト受信に成功）。`/api/contact` はGETで405（ルートが存在する）。環境変数名: `RESEND_API_KEY`、`CONTACT_FROM_EMAIL`、`CONTACT_TO_EMAIL`（値は記載しない）。本番の環境変数の設定状況は**未確認**。
- **ブログ**: 記事12件を `/<slug>` で公開（`/blog` の一覧は6件）。`/blog/<slug>` は307で `/<slug>` へ転送。記事ごとのcanonicalとOGP（title・description・url・type）を設定済み。
- **OGP**: `ogp-ekusid-v2-1200x630.png`（1200×630）。旧OGP URL（`/ogp-ekusid.png`、`/ogp-ekusid-code-x.png`、`/opengraph-image` 系）はv2へrewrite。`/ogp-ekusid-original.png` などの旧画像は引き続き配信。
- **画像ロゴ**（ヘッダー・フッター）、料金プラン削除済み、表記は「Codex」に統一。
- **動画**: `ekusid-pr.mp4`（会社紹介）、`ekusid-hero-demo-original.mp4`（反響対応デモ）。

### 5. GitHubの現在の状態

| 項目 | 内容 |
|---|---|
| リポジトリ | `tachibana-d/ekusid-website`（Private。ユーザー確認済み） |
| 作業ブランチ | `claude/ekusid-handoff-2026-10-10`、**HEADは作業で変わるため、ここに書かれたIDを最新として扱わない。** 2026-10-21の確認時点では、HEAD `75a27d1`（`.gitignore` の除外ルール追加）で、ローカルのみ（**未push**）。`origin` の同ブランチは `4829dbb`。**最新のHEAD・同期状況は、作業開始時に `git status --short --branch` と `git log --oneline -5` で確認する** |
| 他のブランチ | `main` = `ed81b05`、`codex/claude-codex-handoff-2026-10-07` = `ed68236`、`codex/hero-background-text` = `156259f`、`codex/business-realignment` = `ea31362`、`codex/business-realignment-1529` = `4e1c394`（いずれも変更なし） |
| このブランチのコミット（`ed68236` 以降） | `63ef9a8` フォーム、`9fccde2` ロゴ、`54b8789` Codex表記、`96d236e` PR動画・プラン削除、`0ded63d` OGP、`4fa5204` ブログ、`c7400fd` SUUMOガード、`d25046c` OGP画像、`ba3726b` ロゴ・hero画像、`9b6b611` 10/15の動画・開発ビルド分離／2026-10-15以降: `0d35d90` 引き継ぎ書更新、`14970e7` 共通ナレッジ参照ルール、`63754b1` `settings.local.json` の追跡解除、`c2cb297` `git push` の承認ルール／2026-10-20以降: `3e5c8e2` 引き継ぎ書更新、`1935590` Codexの承認ルール強化、`4829dbb` runbook更新、`75a27d1` `.gitignore`（機密メモ・Python生成物の除外） |
| `main` への統合・Pull Request | **未実施**（PRの有無は未確認） |

### 6. GitHubと本番の差異

- **挙動の一致**: GitHubのHEAD（`9b6b611`）を `git archive` で展開してビルドし、ローカルで起動して本番と比較した結果、**22ページ（主要8＋`/suumo`＋`/suumo-response`＋記事12）の表示テキスト・OGP/Twitterのメタ・画像URL・リンクが完全に一致**した。動画2本（`ekusid-pr.mp4`、`ekusid-hero-demo-original.mp4`）もSHA-256が本番とGitで一致。主要ルートの応答も一致。
- **限界**: 上の22ページ比較は**挙動による確認**であり、バイト単位の一致ではない。
- **デプロイされたソースの照合（Vercelのデプロイファイル一覧API、読み取りのGET）**: 本番デプロイのソースファイル**92件のうち91件が、コミット `9b6b611` とバイト単位で一致**した。残り1件は、Next.jsが自動生成した `next-env.d.ts`。この方法でVercelから本番のソースを取得・照合できることは確認済み。ただし、取得したソースから本番を復元する手順が完全に検証済みであるわけではない（`docs/deploy-runbook.md` の「要検証」を参照）。
- **本番に出ていないが、手元にある未追跡のもの**: `public/videos/ekusid-pr-hero-enhanced-1080.mp4`（約44MB、本番は404）、`public/videos/ekusid-suumo-76s-v2.mp4`（約32MB、本番は404。内容は `ekusid-hero-demo-original.mp4` と同一バイト）。
- **10月12日の永続バックアップとの差**: HEADにあって10月12日のバックアップにないもの＝SUUMOデモ2ページ、SUUMO API 2本（ガード付き）、`data/suumo/extracted/*.json`、`.eslintrc.json`、`app/favicon.ico`、`lib/og-image.tsx`、`ekusid-hero-demo-original.mp4`。内容が変わっているもの＝`app/about/page.tsx`、`app/services/page.tsx`、`next.config.mjs`、`tsconfig.json`、`.gitignore`。

### 7. 未コミット・未追跡・stash（保護対象）

Codexまたはユーザーの作業を含む。**削除・整理・上書きしない。`git add .`、`reset`、`clean`、`stash` は使わない。**

- 変更あり: なし（追跡対象の未コミット変更はない。2026-10-20時点の記録）。ただし `HANDOFF.md` の「履歴（Codex期）」以降の追記は、**削除・改変しないこと**。
- 未追跡（**16件**、2026-10-21確認。今回は整理対象外）: SUUMO旧版4ディレクトリ（`app/api/suumo-response-before/`、`app/suumo-response-before/`、`components/suumo-response-before/`、`lib/suumo-response-before/`。別リポジトリ `ekusid-suumo-response-before` で管理）、QR素材（`public/ekusid-pr-qr.*`、`public/ekusid-qr.*`、`会社HP_QRコード.svg`）、`cashflow-slide-current.svg`、OGP画像3枚（`public/ogp-ekusid.png`、`-code-x.png`、`-line-clean-20261010.png`）、動画2本（上記）、`scripts/create_one_minute_company_flyer.py`（Codex由来と見られる）。`scripts/__pycache__/` と、`2026-…` で始まる面談・提案メモ26件は、`.gitignore` で通常の追加対象から除外済み（下記15）。
- stash 1件（`stash@{0}`、2026-10-08の「backup-before-claude-code」）。現在の作業ツリーの古い一部で、内容は引き継ぎ済み。ユーザーの承認なしに適用・削除しない。

### 8. 永続バックアップ

| 場所（`~/works/backups/`） | 内容 |
|---|---|
| `ekusid-release-candidate-hp-improvements-2026-10-10`（＋`.sha256`） | 2026-10-12の本番（`dpl_6LW1sK…`）のソース。`.vercel` なし。チェックサム照合済み。**現在の本番ではない**（10/15の変更を含まない） |
| `ekusid-release-candidate-suumo-api-off-2026-10-10`（＋`.sha256`） | 10/10 20:45の本番（`dpl_CrfsEU…`）のソース |
| `ekusid-contact-release-prod-source-2026-10-10`（＋`.sha256`） | 10/10 19:23の本番（`dpl_7mocpx…`）のソース。**SUUMO APIが公開される版** |
| `ekusid-prod-baseline-before-suumo-api-off-2026-10-10.txt` | 10/10の本番の状態記録（GETのみ） |
| `ekusid-handoff-snapshot-2026-10-10`、`ekusid-migration-2026-10-10`、`ekusid-deploy-mirror-backup-2026-10-10` | 作業ツリー・履歴・旧ミラーの保全。**古い状態を含む。デプロイ元にしない** |
| `ekusid-production-source-2026-10-15-FSmSto-9b6b611/` | **現在の本番（`dpl_FSmSto…`、2026-10-15）のソースの永続保存用コピー**（コミット `9b6b611` の追跡済みファイル108件。`README.md`、`FILE-LIST.txt`、`SHA256SUMS.txt` 付き）。`.vercel` なし。**変更・上書き・削除、およびここからのデプロイをしない** |
| `exponential-handoff-snapshot-2026-10-10` | 他プロジェクト（対象外） |

現在の本番の保全は完了している（上の表の `ekusid-production-source-2026-10-15-…` の行）。Vercel APIでの照合結果は、上記6を参照。今後、本番が更新された場合は、新しい名前で新しいコピーを作る（作成方法は `docs/deploy-runbook.md` を参照）。

### 9. SUUMOデモページ・APIの公開状態（記録のみ・今回は変更しない）

ユーザーは `/suumo` と `/suumo-response` を不要なページと判断している。ただし、**削除・非公開化はまだ行っていない**。扱いはユーザーの方針に従い、個別に判断する。

| 対象 | 2026-10-15の状態 | 備考 |
|---|---|---|
| `/suumo`（「SUUMO掲載準備AI デモ」） | **公開（200）** | トップ・ナビ・フッターからのリンクは0件。**`noindex` 未設定（2026-11-04確認）。`sitemap.xml`・`robots.txt` からは除外済み（2026-11-04〜）** |
| `/suumo-response`（「SUUMO反響対応AI」） | **公開（200）** | 同上 |
| `/suumo-response-before` | 非公開（404） | 未追跡のコードのみ。別リポジトリで管理 |
| `/api/suumo/process` | GETで405（ルートは存在） | コード上は、環境変数 `ENABLE_SUUMO_API` が `"true"` のときだけ有効で、それ以外は404。**本番の `ENABLE_SUUMO_API` の設定値は未確認**（確認・変更していない）。POSTは実行していない |
| `/api/suumo-response/image` | 404（許可リストのファイル名を指定した場合も） | ガードが有効と見られる。デモページ内の図面画像の表示状態は未確認 |
| `/api/suumo-response-before/image` | 404 | 同上 |

注意: `ENABLE_SUUMO_API` を `true` にすると、OpenAI・Googleの処理や図面の画像が動作する（認証なし）。**勝手に設定しない。**

**SUUMOデモページの検索除外・今後の対応方針（2026-11-04記録）**

- サイトマップ除外だけでは検索インデックス掲載を防げない（Googlebotはサイトマップ外のURLも直接クロールする）。
- **推奨対応**: 各ページの metadata に `robots: { index: false, follow: false }` を追加し、`noindex` タグで掲載を拒否する。`robots.txt` の Disallow は **使わない**（Googleは`noindex`をDisallowされたページから読めないため、既存インデックスを削除できなくなる）。クロールは許可しつつ`noindex`を返すのが正しい運用。
- 実装例（`app/suumo/page.tsx` と `app/suumo-response/page.tsx`に追記）:
  ```ts
  export const metadata = {
    // ...既存の title/description...
    robots: { index: false, follow: false },
  };
  ```
- 今回は変更せず、ユーザーの承認を得てから別作業として実施する。

### 10. デプロイ・ロールバック方針

- 詳細は **`docs/deploy-runbook.md`** を参照（一部は「要検証」）。
- **本番デプロイは、毎回ユーザーの明示承認が必要。** 実行前に、差分とリスクを提示する。
- **リポジトリ直下（`~/works/ekusid`）や `/private/tmp` から、承認なく本番へデプロイしない。** `/private/tmp` は再起動やmacOS更新で消える（2026-10-12に実際に消えた）。永続的な元として使わない。
- **現在の本番を勝手にロールバックしない。** 異常の疑いがあっても、まず報告して承認を待つ。
- 古いバックアップやディレクトリからのデプロイは禁止（フォーム修正の消失、SUUMO APIの再公開、10/15の動画の消失などが起きる）。
- 旧Productionへ戻す場合は、**戻した後にSUUMOデモページ・APIの公開状態を必ず確認する**。戻し先によって状態が異なる（例: `dpl_7mocpx…` はSUUMO API 3本が公開。`dpl_CrfsEU…` / `dpl_6LW1sK…` はAPIが停止／デモページは非公開。いずれも10/15の動画は含まない）。ロールバックしても環境変数は変わらない。

### 11. CodexとClaude Codeの共同作業上の注意

- 同じファイルを同時に編集しない。作業の前後に `git status --short --branch`、`git log --oneline -5`、`git diff` を確認する。
- 2026-10-15 16:10に、`9b6b611`（Codex側またはユーザーの作業）がコミット・pushされた。作業中でも、HEADは動き得る。
- Codex由来と見られる未追跡ファイル（上記7）には触れない。
- 未コミット・未追跡のファイルは、**件数ではなく内容で確認する**。

### 12. `.vercel` と誤デプロイのリスク（記録のみ・今回は変更しない）

- `~/works/ekusid/.vercel` は本番プロジェクト `ekusid` に接続されている。中に**2026-08-27の古い `output`** がある（`--prebuilt` を使うと古いビルドが出る）。
- `~/works/backups/` 内の複数のバックアップにも、`ekusid` に接続された `.vercel` が残っている（`ekusid-deploy-mirror-backup-…`、`ekusid-contact-release-prod-source-…`、`ekusid-handoff-snapshot-…/ekusid`、`ekusid-migration-…/worktree`）。ここからデプロイしない。
- `ekusid-crm`、`meishi-manager`、`meeting-recorder` の `.vercel` は別プロジェクト（`ekusid` ではない）。対象外。
- 整理（退避など）は後続作業。実施にはユーザーの承認が必要。

### 13. 今後の作業の優先順位と未確認事項

1. **【完了】** 現在の本番ソースの永続保存用コピーを作成（2026-10-15。チェックサム付き。上記8）。
2. **【完了】** 2026-10-15の本番反映に伴う文書更新（`0d35d90`）と、2026-10-20のClaude Code権限設定・共通ナレッジ参照ルールの更新（`14970e7`、`63754b1`、`c2cb297`）は、コミット・push済み。今後の対応が残るのは、本ファイルと `CLAUDE.md` の「14.」反映分（未コミットの場合は、ユーザーの承認後にコミット・push）と、`docs/deploy-runbook.md` の確認のみ。
3. 未追跡ファイル16件の扱い（SUUMO旧版、動画2本、QR、OGP旧画像、`cashflow-slide-current.svg`、Codexのスクリプト）を、ユーザーと決める。面談メモ26件は、除外ルールと別フォルダへの保存により対応済み（下記15）。
4. SUUMOデモページ・APIの扱い（不要と確認済み。方法は未決定）。
5. `.vercel` の整理と、デプロイ手順の検証（`docs/deploy-runbook.md` の「要検証」）。
6. `main` への統合・PRの要否。
7. 未確認: 10/15のデプロイ元フォルダ（`/private/tmp/ekusid-release.DFzqux`）が現在も存在するか、本番の環境変数の設定状況、10/14のPreviewの内容、デモページ内の図面画像の表示、XのTwitter用メタ、`AGENTS.md`・`DESIGN_SPEC.md` の古い記載（旧ドメイン、役職名、モデル表）。

### 14. Claude Code権限設定とGit運用（2026-10-20）

確認日: 2026-10-20（JST）。以下のHEAD・同期状況は**2026-10-20時点の記録**であり、最新の状態は作業開始時にGitで確認する。

- **ブランチとHEAD**: `claude/ekusid-handoff-2026-10-10`、`c2cb297`。GitHub（`tachibana-d/ekusid-website`）の同ブランチと同期済み（追跡対象の未コミット変更なし）。
- **`.claude/settings.local.json`**: Git追跡を解除済み（`63754b1`）。`.gitignore` に除外ルールを追加。**実ファイルは各Macに残る個人設定**で、リポジトリには含まれない。他の環境では必要に応じて再作成する。
- **`.claude/settings.json`（共有設定）**: `git push` は承認が必要（ask）。通常の `git push` は、承認画面の表示を実機で確認済み。
- **force push・ブランチ削除などのdenyルール**（`--force`、`-f`、`--force-with-lease`、`--delete`、`-d`、`--mirror`、`:ref`、`+ref`）は設定済みだが、**実動作は未検証**。拒否を確認する安全な手段がないため、確認できるまで「未検証」として扱い、これらのpushは実行しない。
- **本番HPの保護**: Vercel関連のask設定とPreToolUseフック（`vercel-guard.py`）は維持。本番デプロイ・ロールバックはユーザーの明示承認が必要という方針は従来どおり。
- **共通ナレッジ**: `~/works/ekusid-knowledge/INDEX.md` と、そこから明示的に参照される必要なファイルの読み取りに限り、必要な場合のみ参照する（`AGENTS.md`、`CLAUDE.md` §12 を参照）。

### 15. 本番公開の安全運用と機密資料の保護（2026-10-21更新）

確認日: 2026-10-21（JST）。Vercelの設定値は**2026-10-19時点の確認**で、今回は再確認していない。

**本番公開の運用（正本: `docs/deploy-runbook.md`）**

- `autoAssignCustomDomains=false`（2026-10-19確認）。**ONに戻さない。** デプロイ（ステージ）と公開切り替え（promote）は別工程で、それぞれユーザーの明示承認が必要。手順は runbook の14章を参照（ここには複製しない）。
- 次回のデプロイは `--prod --skip-domain` を使う方針。**Hobbyでの `vercel promote`、`--skip-domain` の実動作、ステージ運用は未検証。**
- Codexの実行時ルール（`.codex/rules/`）が実際に適用されるかは**未確認**。force pushなどの `deny` ルールの実動作も**未検証**。

**機密資料（商談・面談メモ）の保護**

- `.gitignore` に除外ルールを追加済み（コミット `75a27d1`。ローカルのみで未push）。ルート直下の日付付き `.md` 26件と `__pycache__/`・`*.pyc` が、通常の追加対象から外れる。
- 商談・面談メモ26件は、すべて `~/Documents/Ekusid/商談・会議メモ/` に同一内容で保存済み（SHA-256照合済み。うち10/20の講演資料4件は、2026-10-21にコピーして照合）。同フォルダのファイル数は40件（このほかDocuments側にだけある資料14件を含む）。リポジトリ内の元ファイルは削除・移動していない。
- `.gitignore` は、**未追跡の新規ファイルの誤追加を防ぐだけ**。`git add -f` による強制追加や、すでに追跡されているファイルには効かない。`git add -A` / `git add .` は引き続き使わない。
- ローカルの隠しref `refs/codex/turn-diffs/*`（19件）のツリーに、面談メモのファイル名が含まれる。**本文もローカルのGit内に保存されている可能性がある**（本文は確認していない）。これらのrefは `origin` にはなく、通常の `git push origin <ブランチ>` では送信されない。**`git push --mirror` や `refs/*` を指定して全refを送る操作は禁止。** これらのrefには触れない・削除しない。
- `.claude/settings.local.json` はGit管理の対象外（`.gitignore` 済み、追跡解除済み）。各Macに残る個人設定で、不要になった許可設定は整理済み（2026-10-21）。
- その他の未追跡ファイル16件は、今回は整理対象外（上記7）。

**バックアップ**

- 本番ソースの永続保存用コピー: 上記8。
- Google Driveへのrcloneバックアップ計画は**中止済み**。**再設定しない。**
- 外付けSSDのTime Machineバックアップは**未導入**（ユーザー申告。実機では未確認）。

### 16. Claude Code引き継ぎの最終整理（2026-10-21）

確認日: 2026-10-21（JST）。上記14の「denyルールは設定済み」の記述のうち、下記の6件は削除済みのため、この節を優先する。

- **Git denyルール6件を削除**: 起動時に警告が発生したため、`.claude/settings.json` から `git push` の `:*` 形式と `refs/*:*` 形式のdeny（`git push`、`git -C * push`、`git -c * push` 各2件、計6件）を削除した。`--force`、`-f`、`--mirror`、`+ref` などの他のdenyルールは残している。
- **`git-guard.py`**: 模擬JSONによる10件のテストがすべて成功した。
- **再起動の確認**: Claude Code v2.1.306の再起動時に、警告は表示されなかった。
- **Codex側の安全ルール**: 設定ファイルとCLIでの判定は確認済み。**デスクトップアプリでの実適用は未確認。**
- **GitHubへのpush**: **未実施**。
- **運用**: 危険なGit操作（force push、ブランチ削除、`--mirror`、全ref送信など）と本番デプロイは、引き続きユーザーの明示承認が必要。

---

## 履歴（Codex期、2026-10-07〜10-10）

以下は、当時の記録です。現在の状態とは異なります。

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

## 16. 2026-11-04 GA4導入デプロイ

### 概要

- **デプロイ日時**: 2026-11-04 21:20:11 JST
- **コミット**: `40804ba`（`feat(analytics): add Google Analytics 4 (G-L72662SNLL)`）ブランチ: `claude/ekusid-handoff-2026-10-10`
- **新Production ID**: `dpl_Db3pmHWX6TWYbTMTqSRrvJXU9Sf9`（promote確認済み ✅）
- **旧Production ID（ロールバック先）**: `dpl_FSmStoNMLrUUSQqmRXoh4yrFPXAY`

### 変更内容

| ファイル | 内容 |
|---|---|
| `components/analytics/GoogleAnalytics.tsx`（新規） | GA4スクリプト（`NODE_ENV=production`のみ）|
| `app/layout.tsx` | `<GoogleAnalytics />`追加 |
| `app/privacy/page.tsx` | 「6.アクセス解析ツールについて」をGA4・オプトアウト情報に更新 |

### 確認済み事項（2026-11-04 ✅）

- `autoAssignCustomDomains`: promote後も `false` のまま（Node.js REST APIで確認）
- GA4スクリプト読み込み: `googletagmanager.com/gtag/js?id=G-L72662SNLL`（1本）
- 初回表示: `google-analytics.com/g/collect`に `en=page_view`、`tid=G-L72662SNLL`、`_s=1` のビーコン送信確認（Performance APIで）
- SPAナビゲーション（`/` → `/about` のLinkクリック）: `page_view`を1回送信、二重計測なし（fetchインターセプトで）
- 主要ページ全10件: 200（`/api/contact`はGETで405）
- SUUMO状態: 変化なし（`/suumo`・`/suumo-response`公開継続）

### 注意事項

- GA4測定IDはコードに直書き（`G-L72662SNLL`）。環境変数には入れていない。
- ステージURL（`ekusid-h4oxh13e9-ekusid.vercel.app`）へのアクセスも同一GA4プロパティに送信される（Vercel本番ビルドでは`NODE_ENV=production`のため）。GA4側でフィルタを設定する場合は、管理画面の「データフィルタ」でドメインを制限する。
- SPAナビゲーション時、GA4の`dp`（document path）パラメータは初期ページ（`/`）のまま変わらない既知の挙動あり。`dl`（document location）は正しいURLを送信しており、GA4レポートの「ページの場所」（page_location）は正しく記録される。

### リリースディレクトリ

- 場所: `~/works/ekusid-releases/2026-11-04-40804ba/`
- `.vercel`は退避済み（`.vercel-deployed-retired/`）。ここからは再デプロイしない。
