# 本番デプロイ手順書（Ekusid HP）

作成日: 2026-10-15
更新日: 2026-10-20（2026-10-19: Vercelの Auto-assign Custom Production Domains を OFF にしたことに伴う追記。14章を参照。2026-10-20: Claude Code・Codexの安全設定に合わせて、HEADの記載、14.3、14.4、14.5を更新）
対象: https://ekusid.com（Vercelプロジェクト `ekusid`）

この手順書は、本番の確認・保全・デプロイ・ロールバックを安全に行うための手順です。
**本番に影響する操作は、毎回ユーザーの明示承認を得てから実行します。承認なしに、デプロイもロールバックもしません。**

**2026-10-19以降、Vercelの Auto-assign Custom Production Domains は OFF です。「デプロイ」と「一般公開への切り替え（promote）」は別の工程であり、どちらもユーザーの明示承認が必要です（14章）。** この設定をONに戻さないでください。

## 0. この手順書の読み方（検証状況の凡例）

| 記号 | 意味 |
|---|---|
| ✅ | 2026-10-10〜10-15に、このプロジェクトで実際に実行して確認した |
| ⚠️ **要検証** | まだ実行していない、または確認が不十分。**確定した手順として使わない**（実行前に、ユーザーへ内容を示して承認を得る） |

特に、次の事項は「要検証」です。

- 環境変数（`VERCEL_ORG_ID`・`VERCEL_PROJECT_ID`）による対象指定（`.vercel` を置かない方式）
- `git archive` で作ったディレクトリからのデプロイ（ビルドと起動は確認済み。デプロイは未実施）
- `vercel rollback` コマンドとダッシュボードの操作（未実行）
- 「リリースディレクトリ」の永続的な保存場所（案のみ）
- Hobbyプランでの `vercel promote` の動作と、ステージ運用（autoAssign OFF下のデプロイ→検証→promote）。**このプロジェクトでは一度も実行していない**（14章）
- Codexの実行時ルール（`.codex/rules/`、`.codex/config.toml`）が、実際に適用されているか（14章）

## 1. 現在の本番環境と正本

| 項目 | 内容 |
|---|---|
| 本番URL | https://ekusid.com |
| Vercelプロジェクト | `ekusid`（組織 `ekusid`） |
| Production ID（2026-10-15 16時台に確認） | `dpl_FSmStoNMLrUUSQqmRXoh4yrFPXAY`（2026-10-15 13:29:52 JST作成） |
| Production ID（2026-10-19に再確認） | 同じ `dpl_FSmStoNMLrUUSQqmRXoh4yrFPXAY`（Ready。`ekusid.com`・`ekusid.vercel.app`・`ekusid-ekusid.vercel.app` が割り当て済み） |
| Auto-assign Custom Production Domains | **OFF**（`autoAssignCustomDomains: false`。2026-10-19にユーザーがダッシュボードで変更。APIの読み取りで確認 ✅）。ONに戻さない |
| Vercelプラン | Hobby |
| デプロイ方式 | Vercel CLIの手動デプロイ。ユーザー申告ではGitHub連携なし（**pushしても本番は更新されない**。2026-10-19にAPIで `link: null` を確認 ✅） |
| コードの正本 | GitHub `tachibana-d/ekusid-website`（Private）。作業ブランチ `claude/ekusid-handoff-2026-10-10`（最新のHEADは固定値として記載しない。**作業開始時に `git status --short --branch` と `git log --oneline -5` でGitを確認する**。`9b6b611` は、2026-10-15時点のHEAD） |
| 現在の本番ソースに対応するコミット | **`9b6b611`**（`feat(site): publish updated videos and isolate dev build`。2026-10-15時点の本番ソースに対応）。**現在のブランチHEADとは異なる**（HEADは作業開始時にGitで確認する）。`9b6b611` より後のコミット（ドキュメントと、Claude Code・Codexの安全設定。2026-10-20時点の例: `b84fc7d`〜`1935590`）は、本番に反映されていない（Git連携がなく、デプロイもしていない） |
| 現在の本番のソース | `9b6b611` をビルドした結果と、22ページで一致した（✅ ビルド結果の挙動の一致。この22ページの比較自体は、バイト単位の確認ではない。ソースファイルのバイト単位の照合は、別途、Vercelのファイル一覧APIで実施した。下の行と13章を参照） |
| 本番デプロイのソースファイルの照合 | Vercelのデプロイファイル一覧API（読み取りのGET）で、本番デプロイのソースファイル92件を取得して比較した（✅）。91件がコミット `9b6b611` とバイト単位で一致し、残り1件はNext.jsが自動生成した `next-env.d.ts` |
| 本番ソースの永続バックアップ | **作成済み**（2026-10-15）: `~/works/backups/ekusid-production-source-2026-10-15-FSmSto-9b6b611/`（`9b6b611` の追跡済みファイル108件。SHA-256一覧・README付き）。変更・上書きしない。デプロイ元にしない |
| 10/15のデプロイ元ディレクトリ | 以前の調査で、`/private/tmp/ekusid-release.DFzqux` と確認した（✅ 当時。デプロイされたソースファイル92件と、このディレクトリの内容の一致を確認）。**このディレクトリが現在も存在するかは保証しない**（`/private/tmp` はmacOSの更新などで消える。現在の存在は未確認）。永続的な保存先として扱わない |

**正本の注意**: 本番へ出るものは「コミットされたコード」とは限りません。過去には、未コミットの作業ツリーや、`/private/tmp` の組み立てディレクトリからデプロイされました。**デプロイ元と本番の一致は、毎回確認します（5〜7章）。**

## 2. 本番の確認方法（読み取りのみ）

### 2.1 現在のProduction IDと状態

```bash
vercel whoami --no-color
vercel inspect https://ekusid.com --no-color
```

✅（2026-10-10〜15に実行）。`id`、`target`（production）、`status`（Ready）、`created`、エイリアス（`https://ekusid.com`）を確認し、HANDOFF.mdの記載と照合します。**一致しない場合は停止して、ユーザーに報告します**（誰かが新しくデプロイした可能性があります）。

```bash
vercel ls ekusid --no-color      # 最近のデプロイ一覧（Production / Preview）
```

✅。

**`ekusid.com` に割り当たっているデプロイ**を見る基準は、`vercel inspect` の結果のIDです。autoAssign OFFの間は、「最新の Production デプロイ」と「ekusid.com に割り当たっているデプロイ」が一致しないことがあります（ステージ状態のデプロイが存在し得る）。両方を確認してください。

autoAssignの現在値は、読み取りAPIで確認します（値を変更しない。環境変数などの項目は出力しない）。

```bash
vercel api /v9/projects/ekusid | jq '{autoAssignCustomDomains, link}'
```

✅（2026-10-19に実行）。`autoAssignCustomDomains` が `false` でなければ、停止してユーザーに報告する。

注: この `vercel api` は読み取り（GET）だけの確認だが、**Claude Code側では、askルールとPreToolUseフックにより承認の対象になる**（実行のたびに承認画面が出る）。Codex側でも、`vercel` で始まるコマンドとして `prompt` の判定になる（14.3）。承認を得てから実行する。

### 2.2 本番のページと状態の確認（GETのみ）

次のURLに、通常のGETを行い、ステータスを記録します（本番へのPOST・フォーム送信は行わない）。

| 区分 | URL | 現在（2026-10-15）の期待値 |
|---|---|---|
| 主要ページ | `/`、`/about`、`/contact`、`/services`、`/services/dx-consulting`、`/services/web-marketing`、`/blog`、`/privacy` | 200 |
| ブログ12記事 | `/<slug>`（`lib/blog-posts.ts` の `slug`） | 200 |
| ブログ転送 | `/blog/<slug>` | 307（`/<slug>` へ） |
| フォーム | `/api/contact` へのGET | 405（ルートが存在する。**実送信はしない**） |
| 動画 | `/videos/ekusid-pr.mp4`、`/videos/ekusid-hero-demo-original.mp4` | 200 |
| OGP | `/ogp-ekusid-v2-1200x630.png`、`/ogp-ekusid-original.png`、`/opengraph-image` | 200 |
| SUUMO（記録のみ） | `/suumo`、`/suumo-response`、`/suumo-response-before`、`/api/suumo/process`、`/api/suumo-response/image`、`/api/suumo-response-before/image` | 8章の表を参照 |

### 2.3 表示内容の指紋（フィンガープリント）

ページの内容を、デプロイ前後・ビルド前後で比較するために、各ページのHTMLから次の4つを抽出して比較します（✅ 2026-10-10〜15に使用。**スクリプトはリポジトリに保存されていない（要整備）**）。

1. 表示テキスト（`<script>`・`<style>`・`<link>`を除いたテキスト）
2. `og:*`・`twitter:*` のメタタグと `canonical`
3. 画像・動画のURL（`src`・`href`のうち `png`・`jpg`・`svg`・`mp4`・`webp`）
4. 内部リンク（`/_next` を除く）

## 3. 現在の本番ソースを保全する方法

**現在の本番（`dpl_FSmSto…`）のソース（コミット `9b6b611`）の永続バックアップは、2026-10-15に作成済み**です。保存先は `~/works/backups/ekusid-production-source-2026-10-15-FSmSto-9b6b611/`（`README.md`、`FILE-LIST.txt`、`SHA256SUMS.txt`、`source/`）。**変更・上書き・削除をしない。ここからデプロイしない。** 現在のブランチHEAD（作業開始時にGitで確認する）は `9b6b611` より新しく、このバックアップには含まれない。以下の3.1は、今後、本番が更新されたときに新しいバックアップを作る手順です。既存の `~/works/backups/ekusid-release-candidate-hp-improvements-2026-10-10` は、10月12日の本番（`dpl_6LW1sK…`）のものです。

### 3.1 保全の手順（案。⚠️ 実行前にユーザーの承認を得る）

1. 2.1で、Production IDと作成日時を記録する。
2. 本番がどのコミットに相当するかを決める（2026-10-15時点の本番は `9b6b611`。現在のブランチHEADではない）。`git archive` で、**追跡済みファイルだけ**を新しいディレクトリへ展開する（未コミット・未追跡のファイルは混ざらない）。
   ```bash
   mkdir ~/works/backups/ekusid-production-source-<日付>-<Production IDの先頭6文字>
   git archive <コミット> | tar -x -C ~/works/backups/ekusid-production-source-<日付>-<ID>
   ```
   ✅ `git archive` の展開とビルドは確認済み。2026-10-15の本番（`9b6b611`）については、保存先ディレクトリを作成済み（上記）。
3. 展開したものをビルド・起動し、2.3の指紋で本番と一致することを確認する（✅ 2026-10-15にHEADで22ページ一致）。**一致しなければ、本番が追跡外のファイルを使っている**ため、保全は完了とせず、ユーザーに報告する。
4. チェックサム一覧（SHA-256）と、コミットID・Production IDを書いたテキストを、同じ場所に保存する。
5. **既存のバックアップは上書きしない。** 新しい名前で作る。**`.vercel` を含めない**（誤デプロイ防止）。

### 3.2 注意

- `/private/tmp` は永続的な保存場所ではない。2026-10-12のmacOS更新で、`/private/tmp/ekusid-*` が消えた。
- Vercelのデプロイファイル一覧API（読み取りのGET）で、本番デプロイのソースファイル92件を取得して照合できることは**確認済み**（✅ 2026-10-15。91件がコミット `9b6b611` とバイト単位で一致、残り1件はNext.jsが自動生成した `next-env.d.ts`）。ただし、**取得したソースから本番を復元する手順（再デプロイなど）が完全に検証済みであるわけではない**（要検証。5章・9章・11章の注意に従う）。
- `~/works/backups/` のバックアップには、`ekusid` に接続された `.vercel` が残っているものがある。**そこからデプロイしない**（HANDOFF.mdの12章）。

## 4. GitHub・ローカル・本番の差分確認

### 4.1 Gitの状態

```bash
git status --short --branch
git log --oneline -5
git diff --stat
git stash list
git ls-remote --heads origin       # リモートのブランチとSHA（読み取りのみ）
```

- ブランチ・HEAD・upstream・push済みか、未コミット・未追跡・stashを確認する。
- **未コミット・未追跡のファイルは、ユーザーまたはCodexの作業の可能性がある。件数ではなく、内容と更新時刻で確認する。**
- Codexのプロセス（ChatGPT/Codexアプリ）が動いていないかを確認する。

### 4.2 GitHubと本番の差分

1. 5〜6章の手順で、GitHubのコミットから作ったビルドを、2.3の指紋で本番と比較する。
2. `public/` の静的資産は、本番が配信しているバイトとSHA-256で比較する。
   ```bash
   curl -sS https://ekusid.com/<ファイル名> | shasum -a 256
   ```
   ✅。ただし `ogp-ekusid.png` と `ogp-ekusid-code-x.png` は、`next.config.mjs` のrewriteで別の画像（v2）が返るため、ファイルと一致しなくてよい。
3. デプロイ対象に、未コミット・未追跡のファイルが含まれていないかを確認する（含めるなら、ユーザーに明示する）。

### 4.3 前回バックアップとの差分

`~/works/backups/` の過去のバックアップと、作ろうとしているリリースを、ファイル単位（SHA-256）で比較し、変更されたファイルの一覧をユーザーに示す。

## 5. 専用リリースディレクトリの使用

- **本番デプロイは、リポジトリ直下（`~/works/ekusid`）、`/private/tmp`、`~/works/backups/` のコピーからは行わない。** 専用のリリースディレクトリを使う。
- 作り方（案、⚠️ 要検証）: `git archive <コミット>` で、追跡済みファイルだけを展開する（✅ ビルドと起動は確認済み）。
- **保存場所（案、⚠️ 未決定）**: 永続的な場所（例: `~/works/ekusid-releases/<日付>-<コミット>/`）。**ディレクトリは未作成。** `/private/tmp` は使わない。
- 展開後の確認:
  - ファイルに、`.vercel`、`.env*`、秘密情報が含まれない。
  - 展開したコミットが、承認されたコミットと一致する。
  - SUUMO関連ファイルを含めるか除くかは、ユーザーの指示に従う（8章）。
- `node_modules` は、ビルドのために別途用意する（✅ リポジトリの `node_modules` をクローンして使用した。`package-lock.json` が同一であることを確認する）。
- Vercelへの接続（`.vercel/project.json`）は、**デプロイ直前に、承認を得てから**用意する。
  - ✅ 過去（2026-10-10・10-12）は、`ekusid` に接続した `.vercel/project.json` を、リリースディレクトリへコピーして実行した。
  - ⚠️ **要検証**: `.vercel` を置かず、環境変数 `VERCEL_ORG_ID`・`VERCEL_PROJECT_ID` で対象を指定する方式（誤デプロイ防止のための案。未検証）。
- **リリースディレクトリを、デプロイ後も本番プロジェクトに接続されたまま放置しない**（`.vercel` の退避は、承認のうえで行う）。

## 6. 事前ビルドとルート検証

リリースディレクトリで、次を実行する（✅ 実行済みの手順）。

```bash
npm run lint                  # .eslintrc.json があること（git archive には含まれる）
npx tsc --noEmit -p tsconfig.json
npm run build
```

- `npm run build` は、Google Fontsの取得が一時的に失敗することがある（✅ 再実行で成功。`next/font` のエラー）。原因が通信の場合のみ、再実行する。
- ビルド結果の「Route (app)」一覧と、`.next/server/app-paths-manifest.json` を確認する。

**`9b6b611`（2026-10-15時点のHEAD。現在の本番に対応）のビルドで確認されたルート一覧（✅ 2026-10-15）**

`/`、`/[slug]`（12記事）、`/about`、`/api/contact`、`/api/suumo-response/image`、`/api/suumo/process`、`/blog`、`/contact`、`/privacy`、`/services`、`/services/dx-consulting`、`/services/web-marketing`、`/suumo`、`/suumo-response`

- この一覧と、**意図した本番の状態**（8章）が一致していることを確認する。意図しないルートが含まれる・消えている場合は、デプロイしない。
- ビルド後、ローカルで起動して確認する（OpenAI・Google・Resendなどの鍵は設定しない、`ENABLE_SUUMO_API` も設定しない）。
  ```bash
  npx next start -p 3999
  ```
  ✅。確認が終わったら、サーバーを停止する。**ローカルでも、問い合わせフォームの実送信はしない。**

## 7. ローカル検証と本番比較、既存動画・フォーム・ブログの維持確認

ローカルで起動したリリースと、現在の本番を、2.3の指紋で比較する。期待される差分（今回のデプロイで意図した変更）以外に、差分が出ないことを確認する。

維持を確認する項目（✅ 現在の状態）:

| 項目 | 確認内容 |
|---|---|
| 会社紹介動画 | `/about` に `/videos/ekusid-pr.mp4` のセクション。ファイルのSHA-256が `1325bc0b8083…`（先頭12桁）と一致 |
| SUUMO反響対応の紹介動画 | `/services` に `/videos/ekusid-hero-demo-original.mp4`。SHA-256が `8ef9487213f9…` と一致 |
| 問い合わせフォーム | `/contact` に `<form>` があり、JSに `/api/contact` の送信処理と「送信失敗」表示がある。`/api/contact` はGETで405。**実送信はしない**（本番へのテスト送信は、ユーザーの承認がある場合のみ） |
| ブログ | 12記事が `/<slug>` で200。`/blog/<slug>` が307で `/<slug>` へ。記事ごとの `canonical`、`og:url`、`og:title`、`og:description`、`og:type`（article）。一覧は6件で、リンク先が200 |
| OGP | `og:image`・`twitter:image` が `ogp-ekusid-v2-1200x630.png`（1200×630）。旧OGP URLが200 |
| ロゴ・画像 | 画像ロゴの表示。`public/` の静的資産が欠落・変更していない |

## 8. SUUMO関連ページ・APIの公開状態の確認

**方針（2026-10-15時点）**: ユーザーは `/suumo` と `/suumo-response` を不要と判断しているが、削除・非公開化は未実施。**扱いはユーザーが個別に決める。デプロイのたびに、公開状態が変わるか（公開される・されなくなる）を確認し、変わる場合は事前にユーザーへ明示する。** SUUMO APIには認証がないため、公開状態の変化は特に慎重に扱う。

| 対象 | 現在の本番（2026-10-15） | リリースでの確認 |
|---|---|---|
| `/suumo`（「SUUMO掲載準備AI デモ」） | 200（公開） | ルート一覧に含まれるか。現在の状態と同じか |
| `/suumo-response`（「SUUMO反響対応AI」） | 200（公開） | 同上 |
| `/suumo-response-before` | 404 | 含まれないこと（旧版は別リポジトリで管理。このリポジトリにcommitしない） |
| `/api/suumo/process` | GETで405（ルートは存在） | コードは `ENABLE_SUUMO_API` が `"true"` でなければ404を返す。本番の設定値は**未確認** |
| `/api/suumo-response/image`、`/api/suumo-response-before/image` | 404（許可リスト内のファイル名を指定した場合も） | 同上 |

- **本番のSUUMO APIへ、POSTしない。** `ENABLE_SUUMO_API` を `true` にしない。
- 画像APIの確認は、許可リスト内のファイル名（`input/` の3ファイル）を、URLエンコードして指定する（GETのみ）。
- 公開状態を変える場合（デモページの除外、ガードの変更など）は、**ユーザーの承認を得た別作業として行う。**

## 9. 本番デプロイ前のユーザー承認

承認を求める前に、次を提示する。**承認は、そのデプロイ1回限り**（以前の承認を流用しない）。

1. デプロイ元（ディレクトリ、コミットID、チェックサム）と、永続バックアップの場所
2. 現在のProduction ID（直前に再確認した値）と、ロールバック先
3. 現在の本番との差分（ファイル一覧、見た目・機能の変化）
4. 検証結果（lint、型チェック、ビルド、ルート一覧、ローカルでの本番比較）
5. SUUMO関連ページ・APIの状態が変わるか
6. 既存の動画・フォーム・ブログ・OGPが維持されること
7. リスク（未確認の事項、Codexの未コミット作業、`.vercel` の接続状況）
8. デプロイ後の確認項目と、異常の判断基準

承認後、実行直前に、再度、Production IDとGitの状態（HEAD、ブランチ）、および `autoAssignCustomDomains` が `false` であることを確認する。**どれかが変わっていたら、実行せずに停止して報告する。**

**この章の承認は「デプロイ（ステージ）」の承認です。一般公開への切り替え（promote）は別の承認が必要です（14章）。**

デプロイの実行（✅ 過去の実績はautoAssign ONの時期のもの。⚠️ 今後は、5章の「要検証」を満たしてから。autoAssign OFFでの実行は未検証）:

```bash
cd <承認されたリリースディレクトリ>     # .vercel/project.json が ekusid に接続されていること
vercel deploy --prod --skip-domain --yes --no-color
```

- ✅ 2026-10-10・10-12に、`ekusid` に接続した `.vercel` を持つリリースディレクトリで実行し、成功した（いずれもautoAssign ONの時期で、成功と同時に `ekusid.com` へ公開された。この時は `--skip-domain` なし）。
- **次回以降の本番デプロイは、`--prod --skip-domain` を付ける方針とする**（Vercel公式資料に記載のオプション。`--prod` と併用し、プロジェクト設定のautoAssignより優先して、そのデプロイへのドメイン割り当てを止める。autoAssign OFFに加えた二重の保護）。**Ekusid環境での `--skip-domain` の実動作は未検証**（14.3）。最初の実行では、デプロイ後に `ekusid.com` が現在のID（`dpl_FSmSto…`）のままか、新しいデプロイがステージ状態か（`vercel inspect`）を必ず確認する。
- **`--skip-domain` を付け忘れても公開されないこと**（autoAssign OFFでステージ状態になること）も、**公式資料に基づく見込みで、未検証**。付け忘れに頼らない。
- `--prebuilt` は使わない（古い `.vercel/output` が使われる危険）。
- 実行したディレクトリが、承認されたものであることを、実行前に確認する（`pwd`）。
- ビルドエラーや、対象プロジェクトの不一致があれば、追加のデプロイをせず停止する。

## 10. デプロイ後の動作確認

読み取り（GET・HEAD）のみ。本番へのPOST・フォーム送信は行わない。

**autoAssign OFFの間は、この章の確認を「公開切り替え（promote）の前」に、新しいデプロイ固有のURL（`https://ekusid-<id>-ekusid.vercel.app`）に対して行う。** 確認が済み、ユーザーが承認してから、14章のpromoteを行う。promote後に、`ekusid.com` に対して、もう一度同じ確認を行う。なお、ステージ中のデプロイのURLは、デプロイ保護（SSO・パスワード）が無効のため、2026-10-19時点では誰でも開ける状態です。**ステージ中のデプロイも本番の環境変数で動くため、このURLに対して、問い合わせフォームの送信や、SUUMO関連APIへのPOSTを行わない**（GET・HEADのみ）。promoteの手順は14.4を参照。

1. `vercel inspect <新しいデプロイのURLまたはID> --no-color` で、新しいデプロイが Ready であること。新しいProduction IDを記録する。**promote前は、`ekusid.com` が引き続き現在のID（`dpl_FSmSto…`）を指していること**を `vercel inspect https://ekusid.com --no-color` で確認する。promote後は、`ekusid.com` が新しいIDを指すこと。
2. 2.2の表の全URL（主要ページ、記事12件、転送12件、動画、OGP）が期待どおりであること。5xxがないこと。
3. 7章の維持項目（動画のSHA-256、フォームの存在、ブログのメタタグ、OGP、ロゴ）。
4. 8章のSUUMO関連の状態が、事前に提示した内容と一致すること。
5. 2.3の指紋を、デプロイ前の本番・ローカルのリリースと比較し、意図した差分だけであること。
6. 結果を、HANDOFF.mdに記録する（Production ID、日時、コミット、確認結果）。ドキュメントの更新は、ユーザーの承認を得てcommitする。

**異常（SUUMO関連の予期しない公開状態の変化、フォームの消失、主要ページ・記事の非200、メタタグ・OGP・ロゴ・動画の異常、5xx、Readyにならない）があれば、追加の変更・再デプロイ・ロールバックを自動で行わず、直ちに報告して承認を待つ。**

## 11. ロールバック前の確認と承認

### 11.1 原則

- **現在の本番は、ユーザーが意図的に公開した状態であり、正常として扱う。勝手にロールバックしない。**
- ロールバックは、**ユーザーの明示承認があるときだけ**実行する。自動実行しない。

### 11.2 ロールバックを検討する前の確認

1. 何が異常かを、再現できる形で記録する（URL、ステータス、時刻）。
2. 現在のProduction IDと、戻し先の候補を確認する（`vercel ls ekusid`）。
3. **戻し先が持つ機能と状態を確認し、ユーザーへ提示する。** 戻すと、現在の本番にある機能（10/15の会社紹介動画、反響対応デモ動画など）が消えることがある。

### 11.3 過去のProductionの内容（2026-10-15時点の記録）

| Production ID | 日時（JST） | 内容と、戻した場合の注意 |
|---|---|---|
| `dpl_FSmStoNMLrUUSQqmRXoh4yrFPXAY` | 10/15 13:29 | **現在**。SUUMOデモ2ページ公開、会社紹介動画、反響対応デモ動画 |
| `dpl_6LW1sKgVYWMaYpbzV6uPx2g7RviT` | 10/12 09:55 | HP改善版。SUUMOデモページ・APIは非公開（404）。**10/15の動画・セクションは含まれない** |
| `dpl_CrfsEUKjAY3efKkFh8qYdGU3zdpn` | 10/10 20:45 | SUUMO API停止版。ブログ一覧のリンク切れ、ロゴ・OGPは旧版 |
| `dpl_7mocpx2Uo92DMGfFNYQSNonxCGWn` | 10/10 19:23 | フォーム修正版。**SUUMO APIが3本とも公開される** |

- **旧Productionへ戻した後は、SUUMOデモページ・APIの公開状態を必ず確認する**（戻し先ごとに異なる。上の表）。フォーム、動画、ブログ、OGPも確認する。
- ロールバックしても、Vercelの環境変数は変わらない。

### 11.4 実行

- Vercelダッシュボードの Deployments から対象を Promote する、または `vercel rollback <デプロイURLまたはID>` を使う。**⚠️ 要検証（どちらも、このプロジェクトでは未実行）。** 実行前に、手順と影響をユーザーに示し、承認を得る。
- 実行後は、10章と同じ確認を行い、結果を報告する。追加の操作は、承認を待つ。
- **Hobbyプランでは、rollbackは「直前の本番デプロイ」にしか戻せない**（Vercel公式資料で確認済みの仕様。ProとEnterpriseは、過去に本番ドメインに割り当てたデプロイならどれにでも戻せる）。この制限は仕様として扱うが、**このプロジェクトでのrollbackの実動作は未検証**。それ以外の旧デプロイへ戻す場合は、promoteまたは再デプロイが必要になる。
- **一度promoteしたデプロイは、再度promoteできない**（公式資料で確認済みの仕様）。以前に公開したデプロイへ戻す場合は、promoteではなくrollbackを使う。したがって、`dpl_FSmSto…` のような、すでに本番に割り当てられたデプロイに戻す操作は、rollbackの対象になる（Hobbyでは、直前のデプロイに限る）。
- **rollback後・promote後は、`autoAssignCustomDomains` が `false` のままかを必ず確認する**（公式資料に、promoteでautoAssignが再び有効になる旨の記載があるため。実際の挙動は未検証）。`true` に戻っていた場合は、報告して、ユーザーの承認を得てから戻す。

## 12. やってはいけないこと

- 承認なしの本番デプロイ・ロールバック。
- リポジトリ直下、`/private/tmp`、`~/works/backups/` のコピーからの本番デプロイ。古いバックアップやPreviewからのデプロイ。
- `.vercel` の変更・削除（承認なし）、`vercel env pull`、環境変数の確認・変更（依頼なし）。
- 本番のSUUMO APIへのPOST、`ENABLE_SUUMO_API` を `true` にすること。
- 本番へのフォーム送信（承認なし）。
- 既存バックアップの上書き・変更。
- 未コミット・未追跡のファイル、stash、Codexの作業の削除・上書き。
- 他プロジェクト（`exponential`、`ekusid-crm`、`meishi-manager`、`meeting-recorder`）への操作。
- Auto-assign Custom Production Domains を、承認なしにONへ戻すこと。ドメイン・エイリアスの割り当て変更、承認なしのpromote。
- デプロイ（ステージ）の承認を、promote（公開切り替え）の承認として扱うこと。
- **プレビューのデプロイをpromoteすること**（本番の環境変数で再ビルドされ、検証したものと別のビルドが本番になる。14.4）。
- ステージ中のデプロイのURLへの、フォーム送信やSUUMO関連APIへのPOST。

## 13. 残っている「要検証」と未確認の事項

- 10/15のデプロイ元ディレクトリは、以前の調査で `/private/tmp/ekusid-release.DFzqux` と確認した（✅ 当時）。**現在も存在するかは未確認で、保証しない。** 永続的な保存先として扱わない。
- 本番の環境変数（`RESEND_API_KEY`、`CONTACT_FROM_EMAIL`、`CONTACT_TO_EMAIL`、`ENABLE_SUUMO_API` ほか）の設定状況。
- 環境変数による `.vercel` なしのデプロイ。`git archive` 由来のディレクトリからのデプロイ。`vercel rollback` の動作。
- 永続的なリリースディレクトリの場所（案: `~/works/ekusid-releases/`）。
- 指紋比較のスクリプトの整備（現在は手作業のスクリプトで、リポジトリに未保存）。
- 現在の本番ソースの永続バックアップは作成済み（3章。2026-10-15、`9b6b611`）。Vercelのデプロイファイル一覧APIとの照合で、本番デプロイのソースファイル92件のうち91件が、コミット `9b6b611` とバイト単位で一致することを確認した（✅）。残り1件は、Next.jsが自動生成した `next-env.d.ts`。このバックアップのREADMEには、この照合結果は反映していない（READMEは未変更）。今後、本番が更新された場合は、新しいバックアップが必要。
- `/suumo`・`/suumo-response` の扱い（ユーザーの方針待ち）。
- Hobbyプランでの `vercel promote` の動作、autoAssign OFFでのステージ運用（14章）。
- `--prod --skip-domain` の実動作、`--skip-domain` なしの `--prod` がステージで止まること、promote後のautoAssignの値（14.3）。
- Codexの実行時ルールの適用（14章）。

## 14. 公開切り替えの運用（Auto-assign Custom Production Domains OFF）

2026-10-19に、ユーザーがVercelダッシュボードで「Auto-assign Custom Production Domains」を OFF にした。変更前後で、`ekusid.com` は同じ `dpl_FSmStoNMLrUUSQqmRXoh4yrFPXAY` を指し、主要ページ、動画、ブログ、フォーム、OGPの状態が変わらないことを確認した（✅ 読み取りのみ）。

### 14.1 現在の状態の記録

| 項目 | 内容 |
|---|---|
| 現在の本番デプロイ（`ekusid.com` に割り当て中） | `dpl_FSmStoNMLrUUSQqmRXoh4yrFPXAY`（2026-10-19に再確認 ✅） |
| `autoAssignCustomDomains` | `false`（OFF）。**ONに戻さない** |
| Vercelプラン | Hobby |
| Git連携 | なし（`link: null`） |
| デプロイ保護 | なし（SSO・パスワードとも無効）。ステージ中のデプロイURLも、URLを知っていれば誰でも開ける |

### 14.2 運用の原則

1. **Auto-assign Custom Production Domains は OFF を維持する。** 変更は、ユーザーの明示承認があるときだけ（ダッシュボードで行う）。
2. **本番HPの変更（デプロイ、promote、rollback、alias・ドメイン・環境変数・Vercel設定の変更）は、すべてユーザーの明示承認が必要。**
3. **「デプロイ」と「一般公開（promote）」は別の工程として扱い、それぞれ別の承認を得る。** デプロイの承認は、promoteの承認を含まない。承認は、その1回限り。
4. **デプロイ後は、公開（promote）の前に、必ず検証する。** 新しいデプロイ固有のURLで、表示、フォーム（存在とJS。実送信はしない）、会社PR動画、SUUMO紹介動画、ブログ12記事、OGP、SUUMO関連の状態を確認する（10章、7章、8章）。
5. **promoteは、検証結果をユーザーに提示し、明示承認を得てから実施する。** 承認前に、現在のProduction ID、promote対象のID、戻し先を提示する。
6. promote後は、`ekusid.com` で同じ確認をやり直し、新しいProduction IDを記録する（HANDOFF.mdへの記録は、承認を得てcommit）。
7. 異常があれば、自動で追加の変更・再promote・rollbackをせず、報告して承認を待つ。

### 14.3 未検証であることの明記

- **Hobbyプランでの `vercel promote` の動作は、未検証。** Vercelの公式資料にHobbyでの制限の記載は見つからなかったが、このプロジェクトでは一度も実行していない。
- **autoAssign OFFでの、ステージ運用（`--prod` のデプロイが `ekusid.com` に割り当てられず、ステージ状態になること→検証→promote）は、未検証。** 公式資料に基づく見込みです。最初に実行するときは、実際にステージ状態になること、`ekusid.com` が変わらないことを確認してから進める。
- **`--prod --skip-domain` の実動作は、Ekusid環境で未検証。** 次回の本番デプロイで使う方針（9章）だが、公式資料の記載に基づくもので、最初の実行時に結果を確認する。`--skip-domain` なしの `--prod` が、autoAssign OFFでステージ状態になることも未検証。
- Hobbyのrollbackは、直前の本番デプロイにしか戻せない（Vercel公式資料で確認済みの仕様。このプロジェクトでの実動作は未検証）。
- 一度promoteしたデプロイは再promoteできない（公式資料で確認済みの仕様。実動作は未検証）。
- **Codex側のVercel承認ルール**（`.codex/rules/vercel-production.rules`、`.codex/config.toml`）: コミット `080c54a` で追加し、`1935590`（2026-10-20）で強化した。`vercel`・`vc`で始まるコマンド（`npx`、`pnpm dlx`、`yarn`、`bunx`、`npm exec` などのランチャー経由を含む）は、**`inspect`・`ls`・`whoami`・`logs` などの読み取り系も含めて、`codex execpolicy check` の判定上、すべて `prompt` になる**（安全を利便性より優先した意図的な仕様）。暗黙のデプロイ（`vercel` 単体、`vercel <パス>`）も同様。デプロイ・promote・rollback・環境変数・ドメインなどの個別ルールも維持している。
- **Codexアプリが、実際にこのルールを読み込み、承認画面を表示するかは、未検証。** 確認できたのは、`codex execpolicy check` によるルール単体の判定だけ。
- **Claude Code側のVercel保護は維持されている**: `.claude/settings.json` のVercel関連のaskルールと、PreToolUseフック（`.claude/hooks/vercel-guard.py`）。フックは、読み取り系（`inspect`・`ls` など）以外の `vercel`・`vc` を承認対象にする。`vercel api` は、読み取りでも承認対象になる。
- Claude Code側は、フックの発火と、手動モードでの承認画面の表示を確認した（✅ 2026-10-19）。ただし、権限モードが「自動」のときは、確認が人に表示されないことがある。**本番に関わる作業は、手動モードで行う。**

### 14.4 公開（promote）の手順

公式資料に基づく手順です。**Ekusid環境での実動作は未検証**（14.3）。各工程の前に、ユーザーの明示承認を得る（デプロイとpromoteは別の承認）。

1. **デプロイ（承認①）**: 9章の手順で `vercel deploy --prod --skip-domain` を実行する。出力されるデプロイ固有のURLと、デプロイIDを記録する。
2. **ステージ状態の確認**: `vercel inspect <新しいデプロイのURLまたはID>` で Ready を確認し、`vercel inspect https://ekusid.com` で、`ekusid.com` が現在のID（`dpl_FSmSto…`）のままであることを確認する。**変わっていたら、停止して報告する**（追加の操作を自動で行わない）。
3. **デプロイ固有のURLで検証**: 10章の確認を、GET・HEADのみで行う。**フォーム送信・SUUMO関連APIへのPOSTはしない。**
4. **promoteの承認（承認②）**: 検証結果、promote対象のID、現在のProduction ID、戻し先（Hobbyでは直前のデプロイのみ）を提示し、明示承認を得る。
5. **promote**: `vercel promote <ステージ済みの本番デプロイのIDまたはURL>`。進行状況は `vercel promote status`、待機時間は `--timeout` で指定できる。
   - **対象は、ステージ済みの本番デプロイ（今回作ったもの）だけ。** ステージ済みの本番ビルドは、再ビルドなしで切り替わる。
   - **プレビューのデプロイはpromoteしない。** プレビューをpromoteすると、本番の環境変数で**再ビルド**され、新しい本番デプロイになる（検証したものと別のビルドが公開される。公式資料の記載）。
   - **一度promoteしたデプロイは、再度promoteできない**。戻す場合はrollbackを使う（11.4）。
6. **promote後の確認**: `vercel inspect https://ekusid.com` で新しいIDを確認し、`ekusid.com` で10章の確認をやり直す。**`autoAssignCustomDomains` が `false` のままか**を、2.1の読み取りAPIで確認する。**`true` に戻っていたら、停止して報告し、ユーザーの承認を得てから戻す**（rollback後のpromoteでは自動割り当てが再び有効になる旨の記載が公式資料にあり、通常のpromoteでの挙動は不明なため）。
7. 異常があれば、自動でrollbackや再デプロイをせず、報告して承認を待つ。

### 14.5 この設定でも防げないこと

- Vercelの設定を変更できる人・トークンによる、ONへの変更。
- ステージ状態のデプロイが作られること自体（公開はされないが、URLは誰でも開ける）。
- ダッシュボード、REST API、別のツールからのpromote・rollback・alias変更。
- **暗黙のデプロイ（`vercel` 単体、`vercel <パス>`）**: Codexでは広い `prompt` ルールで対象にしているが、Claude Codeでは、フックと `settings.json` のaskに依存する。ルールの読み込み自体は、Codexアプリでは未検証。
- **ルールの限界**: Codexの `prefix_rule` は、コマンドの先頭の語の一致で判定する。`sh -c "vercel …"` などのシェル経由、スクリプト内の実行、記載外のランチャー、`curl` などによるVercel REST APIの呼び出しは、ルールだけでは防げない。Claude Codeのフックも、パターンの照合であり、難読化されたコマンドやスクリプトの中身は見えない。
- したがって、**ルールだけで本番HPの安全を保証することはできない。** Git連携なし、autoAssign OFF、デプロイ・promote・rollbackごとの明示承認、手動モードでの作業、`.vercel` の整理（HANDOFF.md 12章）と合わせて運用する。
