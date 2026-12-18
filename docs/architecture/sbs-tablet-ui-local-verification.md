# 強度行動障害支援 SPFx：現場タブレット UI ローカル修正候補・検証記録

- 日付：2026-12-18（JST）
- 対象：yasutakesougo/severe-behavior-support-spfx
- 基準 main SHA：`08a0314180df97cc0c9487529d448b19d7f55125`
- 状態：Draft PR #716／Human Acceptance HOLD（Ready / Merge / Deploy は未実施）

## 境界

第 1〜4 節は、main `08a0314180df97cc0c9487529d448b19d7f55125` に対するローカル候補時点のスナップショットである。差分 10 ファイル、199 行追加、16 行削除、行番号、テスト件数、CI、Chromium 未到達は、その時点の記録であり、PR #716 の最新 Head の結果ではない。

第 5 節は Head `410a0c4bf97d136bb976ac2a151da4f8db436189` 時点の P2 拠点ロックである。第 6 節は Head `86758719f9c6b2e4952a6147be2240a69884fe29` 時点の P1-1 / P1-2 / P2-1 である。最新のファイル数・テスト件数・合成ブラウザー結果は第 7 節を見る。

ローカル候補時点のメタデータ（第 1〜4 節と同じスナップショット。最新 Head ではない）:

- 承認範囲：分離コピー内のコード修正と合成データ試験のみ。
- 差分：10 ファイル、199 行追加、16 行削除。当時は未コミット。
- パッチ：`sbs-tablet-ui-local-candidate.patch`
- パッチ SHA-256：`d3d0be27d4d9313d48dba8d40fa8eaa3f9d61095660a3cb2fbb774daf32b52aa`

## 1. 変更内容と照合結果

行番号は修正候補（未コミット）のもの。全パスはリポジトリルートからの相対パス。

|項目|判定（ローカル候補）|根拠・範囲|
|---|---|---|
|支援計画|部分適合| `spfx/src/shell/procedure/canonical-procedure-adapter.ts:86–105,280`。組織・拠点・利用者・計画 ID・版が一意に一致した場合だけ目標を取得。重複・不一致・不正値は非表示。|
|手順詳細|部分適合| `spfx/src/shell/procedure/CurrentProcedure.tsx:131–158`、`CurrentProcedureUx.module.scss:197–211`。閉じた状態の目標詳細を追加。実機の表示やタッチ操作は UNKNOWN。|
|記録入力|不足| `spfx/src/shell/procedure/ProcedureRecordForm.tsx:351`。補足欄を下書き専用と明示。公式記録への保存や目標 ID の関連付けは実装していない。|
|役割別導線|UNKNOWN|既存の導線・記録開始可否を変更していない。目標表示は canonical overview の読み取り専用経路のみ。現場職員の全導線での目標参照は未確認。|
|権限|部分適合| `spfx/src/shell/procedure/canonical-procedure-adapter.ts:399–417`、`spfx/src/shell/users/users-session-draft-resume.ts:22–31`。照合キーに基づく表示・復元。権限、永続化、SharePoint 設定は変更していない。実環境権限は UNKNOWN。|
|入力保持|適合（限定）| `spfx/src/shell/users/users-session-draft-resume.ts:34–40`。実施日時のみの変更やクリアを保持対象とし、組織・拠点が異なる下書きを復元しない。セッション内の合成試験のみ。端末再起動・ブラウザー再起動後は UNKNOWN。|
|観察と評価の分離|部分適合|目標は参照専用。達成判定・自動評価・公式記録保存契約を追加していない。実際の職員運用での区別は UNKNOWN。|

実施日時の初期値は既存の合成用固定値のまま。実日時を生成する仕様には変更していない。
補足欄の永続化は別スコープの判断事項とし、今回の変更は未保存であることの明示に限定した。

## 2. 実行結果

分離コピーに Node.js 22.23.1 を公式配布物のチェックサムを確認して導入。ルート・SPFx の npm ci は両方成功。

|検証|結果|
|---|---|
|基準コードでの実施日時のみ変更した下書きの保持|FAIL を再現（期待 true、実際 false）|
|ルート verify:ci の test 前まで|PASS（skills、UI catalog/templates、lint、UI semantics、format、typecheck）|
|ルート verify:ci 全体|FAIL。tsx CLI の IPC listen が EPERM|
|ルート代替実行（同じ tests 配下、Node --import tsx）|1,070 PASS、0 FAIL、0 skip|
|契約境界、canonical resolver bundle、scope、a11y、lifecycle bridge|各 exit 0。scope は未コミット差分10ファイルも検査|
|SPFx Heft test --clean|602 PASS、0 FAIL、76 PASS スイート。exit 0|
|SPFx 警告|Heft の集計61件。React act 警告も出力。警告ゼロではない。基準との差分は未評価|
|git diff --check|PASS|
|パッチ逆適用チェック（変更済み分離コピー）|PASS|
|Chromium による1024×768、390×844比較|UNKNOWN。起動時に Chromium 本体が見つからず、画面検証に到達していない|

SPFx の初回実行は生成済み B2 build basis がないため失敗。
リポジトリ所定の prepare:b2-build-basis を実行した後、再実行で成功した。
ソースや試験ランナーには環境回避の変更を加えていない。

追加・更新したテストは目標の完全一致と不一致、重複、空配列、不正値、読み取り専用表示、折りたたみ、下書き保持、組織・拠点の不一致、補足欄の明示を対象とする。
関連4スイートは合計24件 PASS。

## 3. 残る受入条件（未実施）

- canonical と通常の現場記録経路の対応を確認する。未照合の計画を別経路へ流用しない。
- 合成データで、対象と版の誤表示0件、利用者・拠点切替時の誤復元0件、保存失敗時の入力消失0件を確認する。
- タブレットで目標参照の操作数、記録開始までの時間、読み取りやすさ、キーボード操作、タッチ領域、フォーカスを確認する。
- 実施日時の初期値と補足欄の正式な保存要否を確定する。目標との記録関連付けを行う場合は契約・権限・履歴を別途設計する。
- 記録の観察事実と評価を分離し、評価結果の確定は既存の権限・人の判断に従う。

実証された業務効果や認知負荷改善はない。現場職員への試験、本番権限の確認、GitHub CI は未実施。

## 4. 実行境界

既存の作業リポジトリは変更していない。Git commit、push、PR 作成、merge、deploy、SharePoint 接続、現場データ・個人情報取得、外部投稿は行っていない。
この成果物はローカル候補の引き継ぎ用であり、正式リリースや実環境の適合を示すものではない。

## 5. P2 追加修正（Draft PR #716・2026-12-18）

独立検証で再現した「拠点表示切替後も旧記録フォームが残る」への限定修正。

|項目|内容|
|---|---|
|編集中の拠点切替|記録フォーム／訂正／取消／保存中は表示専用セレクターを lock|
|切替時のフォーム|許可された切替では手順・記録 chrome を閉じ、旧フォームを残さない|
|下書き|切替時に無警告で破棄しない。表示拠点と binding の不一致は remember／resume 拒否|
|Ready / Merge / Deploy|HOLD 維持|

変更ファイル例: `AppShellChrome.tsx`、`SiteSelector.tsx`、`site-selection-lock.ts`、`users-session-draft-resume.ts` および対応テスト。

この節の時点では、主要ナビ遷移による下書き消失と、不一致拠点で記録を開いたあとの元拠点下書き消失が合成ブラウザーで残っていた。解消は第 6 節。

## 6. P1-1 / P1-2 / P2-1（Draft PR #716・承認後）

更新前 Head：`410a0c4bf97d136bb976ac2a151da4f8db436189`。この節を含むコミットが、その Head への fast-forward である。

検証記録を除く変更は 6 ファイル（新規 1）: `AppShellChrome.tsx`、`AppShellChrome.procedure-surface-lock.test.tsx`、`site-selection-lock.ts`、`ux/index.ts`、`users-session-draft-resume.ts`、`users-session-draft-resume.test.ts`。

|項目|内容|
|---|---|
|P1-1|表示拠点と手順コンテキストが不一致のとき記録開始を止め、案内を出す。`forgetUserSessionDraft` は呼ばない。`rememberUserSessionDraft` は `procedureBindingContextsMatch` が真のときだけ既存下書きを削除・置換する。|
|P1-2|記録／訂正／取消フォーム表示中は主要ナビを拠点切替と同じ条件でロックし、理由と戻る導線を出す。押下ではフォームを閉じず、下書きも消さない。|
|P2-1|`AppShellChrome.procedure-surface-lock.test.tsx` で上記をマウントして検証する。|
|Ready / Merge / Deploy|HOLD 維持|

根拠の位置（この節を書いた時点）:

- `spfx/src/shell/ux/AppShellChrome.tsx`：`handleDestinationChange` は `siteSelectionLocked` で戻る。`handleRecordProcedureRequest` は不一致で `recordStartBlocked` を立てて戻る。ロック理由は `data-shell-ux="primary-navigation-lock-reason"`。
- `spfx/src/shell/users/users-session-draft-resume.ts`：別コンテキストの既存下書きは削除しない。
- `spfx/src/shell/ux/site-selection-lock.ts`：ロック理由と記録開始拒否の文面。

### 6.1 実行結果

Node は環境の 22.24.0。リポジトリ指定は 22.23.1。

|検証|結果|
|---|---|
|root `npm run lint`|PASS|
|root `npm run format:check`|PASS（`users-session-draft-resume.test.ts` を prettier 後）|
|root `npm run typecheck`|PASS|
|root `npm test`|1,070 PASS、0 FAIL、0 skip|
|SPFx ESLint（変更 6 ファイル、`.eslintrc.js`）|PASS、warning 0|
|SPFx Heft test|79 スイート、609 PASS、0 FAIL|
|既存 field-workflow-ui smoke|PASS。SharePoint / Graph リクエスト 0|
|合成ブラウザー 1024×768 と 390×844|両方 PASS。詳細は 6.2|

Heft は所定の `prepare:b2-build-basis` で gitignore 対象の生成ファイルを作ったあと実行した。生成ファイルはコミットしない。

### 6.2 合成ブラウザー受入（両画面サイズ）

ハーネスは `spfx/smoke/field-workflow-ui/smoke-entry.tsx`。完全合成。SharePoint / Graph リクエスト 0。

|受入|1024×768|390×844|
|---|---|---|
|編集中の拠点切替ロック|PASS|PASS|
|編集中の主要ナビロック、理由、戻る導線、下書き保持|PASS。無警告の入力消失 0 件|PASS。0 件|
|別拠点での記録開始ブロックと、元拠点へ戻した下書き保持|PASS。誤復元 0 件。無警告の入力消失 0 件|PASS。0 件|
|許可された拠点切替直後の旧記録フォーム|0 件|0 件|
|同一対象で実施日時のみ変更した下書き|PASS|PASS|
|支援目標の読み取り専用、補足欄の非保存明示|PASS|PASS|

### 6.3 UNKNOWN（この節でも未検証）

- 組織が異なる下書きのブラウザー操作。合成シェルに組織切替はない。関数テストでは別組織の復元拒否を確認している。
- 実機タブレット、端末再起動後の保持、本番権限、認知負荷軽減効果。
- field-workflow-ui 以外の slice smoke。
- GitHub CI のこのコミット結果。ローカル Heft / root test の成功を CI 成功とは扱わない。

## 7. 新規 P2 三件（Draft PR #716・R2 PASS 後）

更新前 Head：`86758719f9c6b2e4952a6147be2240a69884fe29`。この節を含むコミットが、その Head への fast-forward である。

|項目|内容|
|---|---|
|P2-1|フォームを閉じたあとのセッション下書きは、Users 以外の主要ナビへ移っても破棄しない。保存契約と永続化境界は変えない。|
|P2-2|デモの表示役割ラジオは、記録フォーム編集中の `siteSelectionLocked` で無効になる。|
|P2-3|記録開始ブロックの案内は、手順画面を離れると消える。|
|Ready / Merge / Deploy|HOLD 維持|

根拠（この節を書いた時点）:

- `spfx/src/shell/ux/AppShellChrome.tsx`：Users 以外へ移る effect から `discardAllUserSessionDrafts()` を外した。`DemoPresentationRoleEntry` に `disabled={siteSelectionLocked}`。`currentProcedureOpen` が false のとき `recordStartBlocked` を戻す。
- `spfx/src/shell/ux/DemoPresentationRoleEntry.tsx`：ロック中は役割ラジオを disabled。
- `spfx/src/shell/ux/AppShellChrome.procedure-surface-lock.test.tsx`：上記 3 件をマウントして検証する。

### 7.1 実行結果

|検証|結果|
|---|---|
|root `npm run lint`|PASS|
|root `npm run format:check`|PASS|
|root `npm run typecheck`|PASS|
|root `npm test`|1,070 PASS、0 FAIL、0 skip|
|SPFx ESLint（変更 3 ファイル、`.eslintrc.js`）|PASS、warning 0|
|SPFx Heft test|79 スイート、611 PASS、0 FAIL|
|既存 field-workflow-ui smoke|PASS。15 チェック。SharePoint / Graph リクエスト 0|
|合成ブラウザー 1024×768 と 390×844|両方 PASS。各 28 チェック。SharePoint / Graph リクエスト 0|

### 7.2 合成ブラウザー（両画面サイズ）

第 6.2 節の受入は維持した。追加分は次のとおり。無警告の入力消失 0 件、誤復元 0 件、旧記録フォーム 0 件。

|追加確認|1024×768|390×844|
|---|---|---|
|閉じた下書きを概要へ移して戻す|PASS。メモが残る|PASS|
|編集中の表示役割ラジオ|PASS。現場職員のまま|PASS|
|記録開始案内を手順から離れる|PASS。案内が消える|PASS|

### 7.3 UNKNOWN

第 6.3 節と同じ。組織違いのブラウザー操作、実機タブレット、端末再起動後の保持、本番権限、認知負荷軽減効果、他 slice smoke、このコミットの GitHub CI は未検証である。
