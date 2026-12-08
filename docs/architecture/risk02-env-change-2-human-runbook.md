# RISK-02｜② 環境変更 — Human 実行 Runbook

```text
repository: yasutakesougo/severe-behavior-support-spfx
Unit: RISK-02-ENV-CHANGE-2
Kind: docs-only human runbook（Cloud Agent は tenant mutation しない）
Authority input:
  本会話の RISK-02｜② 環境変更 GO（安武委任 / 人実行別プロセス）
  Mac 上の変更票ドラフト（本 Agent は現物未読）
Status: RUNBOOK READY FOR HUMAN EXECUTION
Cloud Agent mutation: FORBIDDEN
Background Agent contract exception: NONE
③ 権限試験: HOLD（別 GO まで）
独立確認担当: TBD
```

## 0. この文書の境界

| 項目 | 扱い |
|---|---|
| 作成・設定・撤回の実行者 | **安武**（管理者環境の別プロセス） |
| Cloud Agent / Background Agent | runbook・証跡様式の文書化のみ。Entra / SharePoint / M365 mutation **しない** |
| ②の終了条件 | 設定結果の読み戻し完了 + 今回付与権限の撤回手順確認 |
| ③ | 別 GO まで保留。本 runbook では試験実行しない |
| 既存サイト・組織グループ変更 | **対象外** |
| 本番操作 | **対象外** |
| 実行者読み戻し vs 独立確認 | 本②の読み戻しは実行者確認。独立確認は TBD・別工程 |

正本との関係:

- [`docs/decisions/DEC-AI-ORG-003.md`](../decisions/DEC-AI-ORG-003.md): Entra / M365 / SharePoint 変更は「禁止（別プロセス）」。本 runbook はその**別プロセス用**手順書であり、Agent 実行権限を新設しない
- [`docs/process/background-agent-contract.md`](../process/background-agent-contract.md): Agent の SP / Entra / M365 mutation 禁止は維持。例外なし
- Issue [#4](https://github.com/yasutakesougo/severe-behavior-support-spfx/issues/4): 試験環境準備の上位 Issue。本②は専用非本番サイト限定の最小 mutation bundle

証跡様式（読み戻し欄）:

- [`risk02-env-change-2-readback-evidence-form.md`](./risk02-env-change-2-readback-evidence-form.md)

---

## 1. Mac 変更票ドラフト — 未読のため必要な節（照合チェックリスト）

本 Agent は Mac 上の変更票ドラフト現物を読めない。実行前に、ドラフトへ次の節があることを人が確認する。欠けていれば **STOP / 報告**（推測で埋めない）。

| # | 必要な節 | 確認 |
|---|---|---|
| D1 | 試験アカウント 4 役の予定表示名・UPN・役割ラベル・非管理者であること | [ ] |
| D2 | 割当予定ライセンス SKU / 製品名、既存在庫確認結果、追加購入不要の根拠 | [ ] |
| D3 | 専用非本番サイト名 `SBS-RISK02-ISG-NP`、URL、テンプレート、所有者、既存サイト非改変の明示 | [ ] |
| D4 | 合成リスト `SupportPlans` の列定義、版履歴有効化、合成データ配置内容 | [ ] |
| D5 | 権限差分マトリクス（版追加用 / 指定行更新用 / 拒否確認用 A・B × スコープ × 権限レベル） | [ ] |
| D6 | 指定行更新用の対象 2 行の合成識別子（作成前ラベルと作成後 Item ID の対応欄） | [ ] |
| D7 | 停止条件（対象不一致・想定外継承/共有・追加購入）と報告先 | [ ] |
| D8 | 今回付与の撤回対象一覧と撤回手順 | [ ] |
| D9 | 証跡の保管先・アクセス制限・資格情報（パスワード等）を試験証跡へ一切残さないルール | [ ] |
| D10 | ③との境界（本②は設定読み戻しと撤回手順確認まで） | [ ] |

ドラフトの値が下表の **PLANNED** と食い違う場合は、**ドラフトを優先して読み戻し様式へ転記**し、食い違いを Findings に残す。食い違いが GO 本文の hard scope（サイト名 / 4 役 / リスト名 / 権限スコープ）を壊す場合は停止する。

---

## 2. 作成前固定（PLANNED）— 実行前に記載・確認

> 実アカウント ID、ライセンス割当結果、サイト・リスト ID、実効権限はここに書かない。
> それらは [`risk02-env-change-2-readback-evidence-form.md`](./risk02-env-change-2-readback-evidence-form.md) の読み戻し欄へ記録する。

### 2.1 試験 4 役 — 予定識別子

| Logical ID | 役割（GO） | 予定表示名（ドラフト未読のため論理名） | 予定 UPN / サインイン名 | 種別 |
|---|---|---|---|---|
| `RISK02-VERSION-ADD` | 版追加用 | `SBS RISK02 Version Add` | `<DRAFT_UPN_VERSION_ADD>` | 非管理者 試験用 |
| `RISK02-ROW-UPDATE` | 指定行更新用 | `SBS RISK02 Row Update` | `<DRAFT_UPN_ROW_UPDATE>` | 非管理者 試験用 |
| `RISK02-DENY-A` | 直接アクセス拒否確認用 A | `SBS RISK02 Deny A` | `<DRAFT_UPN_DENY_A>` | 非管理者 試験用 |
| `RISK02-DENY-B` | 直接アクセス拒否確認用 B | `SBS RISK02 Deny B` | `<DRAFT_UPN_DENY_B>` | 非管理者 試験用 |

```text
PLANNED 共通制約:
  管理者ロール付与禁止
  本番職員アカウントの流用禁止
  既存組織グループへの所属追加は対象外（本②では新規試験アカウント + サイト限定 ACL のみ）
  実 Object ID / UPN は、アクセスを制限した読み戻し様式へ記録する
  パスワード / 一時パスワード / 復旧コード / token / Cookie / Secret は、
    私有保管分を含むすべての試験証跡への記録を禁止する
  認証に必要な資格情報は、組織が承認した資格情報管理手段で取り扱う
```

### 2.2 割当予定ライセンス

| 項目 | PLANNED |
|---|---|
| 方針 | **確認済みの既存ライセンス**を 4 アカウントへ割当 |
| SKU / 製品名 | `<DRAFT_CONFIRMED_EXISTING_LICENSE_SKU>`（変更票ドラフト記載値） |
| 追加購入 | **禁止**。在庫不足または未確認なら停止して報告 |
| 割当結果の記録先 | 読み戻し様式 §3（SKU 名と「割当済み / 失敗」のみ。ライセンスキーや秘密は書かない） |

### 2.3 専用サイト・合成リスト構成

| 項目 | PLANNED |
|---|---|
| サイト論理名 | `SBS-RISK02-ISG-NP` |
| サイト種別 | 専用 **非本番**。パイロット既存サイト（`severe-support-isogo` / `severe-support-honmoku`）は変更しない |
| 予定 URL | `https://isogokatudouhome.sharepoint.com/sites/SBS-RISK02-ISG-NP`（ホストは既存証跡のテナントホスト。スラッグは GO サイト名） |
| リスト Display Name | `SupportPlans` |
| 版履歴 | **有効** |
| データ | 承認票 / 変更票記載の**合成データのみ**。実在個人・本番データの混入禁止 |
| 対象 2 行（行更新用） | 合成ラベル `<SYNTH_ROW_1>` / `<SYNTH_ROW_2>`（ドラフト記載。作成後に Item ID を読み戻し） |

### 2.4 権限差分（今回付与の意図）

| 役 | 付与スコープ | 付与しないもの | 撤回対象に含める |
|---|---|---|---|
| `RISK02-VERSION-ADD` | **対象リスト `SupportPlans` 全体**に、版追加に必要な権限（ドラフトの権限レベル名を転記） | サイト全体の過剰権限、他リスト、既存サイト | Yes |
| `RISK02-ROW-UPDATE` | **対象 2 行のみ**の項目レベル権限（ドラフトの権限レベル名を転記） | リスト全体の編集権限、他行、他リスト | Yes |
| `RISK02-DENY-A` | 対象リスト `SupportPlans` の権限は **付与しない** | リスト権限・項目権限 | 付与が誤って発生した場合のみ撤回対象 |
| `RISK02-DENY-B` | 対象リスト `SupportPlans` の権限は **付与しない** | リスト権限・項目権限 | 付与が誤って発生した場合のみ撤回対象 |

```text
継承・共有の扱い:
  想定外の継承・共有権限が見つかった場合は該当箇所で停止して報告
  既存組織グループや既存サイト ACL の変更で「代用」しない
```

### 2.5 証跡の保管先（PLANNED）

| 種別 | 保管先 | 公開 / アクセス |
|---|---|---|
| 読み戻し（Object ID・UPN・ライセンス結果・権限結果・撤回確認） | [`risk02-env-change-2-readback-evidence-form.md`](./risk02-env-change-2-readback-evidence-form.md) の**記入済み**副本 | **アクセス制限必須**（空テンプレートのリポジトリ配置とは別） |
| 非秘密の画面証跡・詳細 ACL ダンプ（資格情報を含まないものに限る） | `<DRAFT_PRIVATE_EVIDENCE_STORE>`（変更票ドラフト記載） | リポジトリ外。必要最小限のみ |
| パスワード / 一時パスワード / 復旧コード / token / Cookie / Secret | **すべての試験証跡で記録禁止**（読み戻し様式・私有保管・通常ログ・GitHub・Agent 会話・本 runbook を含む） | 禁止。組織承認の資格情報管理手段のみ |
| 独立確認用コピー | 独立確認担当が決まってから、上記ルールのまま手渡し。現時点 TBD | TBD |

---

## 3. 停止条件（Fail Closed）

次のいずれかで**即座に停止して報告**する。③へ進まない。撤回が必要な途中成果があれば読み戻し様式へ記録する。

1. 対象（アカウント役割・サイト名・リスト名・権限スコープ）が承認票 / 変更票と一致しない
2. 想定外の継承・共有権限が見つかる
3. ライセンス追加購入が必要、または「確認済み既存ライセンス」が証明できない
4. 既存サイト / 組織グループ / 本番リソースへの変更が必要に見える
5. 合成データ以外（実在個人・本番由来）の配置が要求される
6. 読み戻しで付与差分と実効権限が一致しない、かつ安全に是正できない

---

## 4. 実行手順（人 / 管理者環境のみ）

各 step の後、問題があれば §3 で停止する。コマンド例は参考であり、環境の標準手順（管理センター UI / Graph / PnP 等）へ読み替えてよい。**Agent は実行しない。**

### Step A — 事前確認

1. §1 のドラフト節チェックを完了する
2. 既存ライセンス在庫を確認し、追加購入不要を記録する
3. `SBS-RISK02-ISG-NP` が未作成であること、パイロット既存サイトを触らないことを確認する
4. 証跡保管先（§2.5）を用意する

### Step B — 試験アカウント 4 件

1. §2.1 の 4 役を非管理者として作成する
2. 予定 UPN（ドラフト値）と論理 ID の対応を、アクセス制限した読み戻し様式へ書く
3. パスワード / 一時パスワード / 復旧コード / token は試験証跡（私有保管を含む）へ残さない。組織が承認した資格情報管理手段で取り扱う
4. 実 Object ID / UPN のみを読み戻し様式 §2 に記録する（資格情報は含めない）

### Step C — ライセンス割当

1. `<DRAFT_CONFIRMED_EXISTING_LICENSE_SKU>` を 4 アカウントへ割当
2. 割当結果（成功 / 失敗）のみ読み戻し様式 §3 に記録
3. 失敗または追加購入が必要なら停止

### Step D — サイトとリスト

1. 専用非本番サイト `SBS-RISK02-ISG-NP` を作成
2. リスト `SupportPlans` を作成し、**版履歴を有効化**
3. 変更票の合成データを配置（対象 2 行を含む）
4. サイト ID、リスト ID、対象 2 行の Item ID を読み戻し様式 §4 に記録

### Step E — 権限差分の適用

1. `RISK02-VERSION-ADD` に **対象リスト限定**の版追加用権限を付与
2. `RISK02-ROW-UPDATE` に **対象 2 行限定**の更新権限を付与（リスト全体編集を付けない）
3. `RISK02-DENY-A` / `RISK02-DENY-B` には **対象リスト権限を付与しない**
4. 実効権限を読み取り、読み戻し様式 §5 に「意図 vs 実効」を記録
5. 想定外の継承・共有があれば停止して報告

### Step F — 付与差分と撤回対象の確定

1. 今回新しく付与した権限だけを「付与差分」として列挙（読み戻し様式 §6）
2. 各差分に撤回手順（UI または同等操作）を対応付ける（§7）
3. 撤回手順を**実行せずに手順確認のみ**行い、確認済みと記録する（②の終了条件）
4. ③の権限試験は実施しない

### Step G — ②クローズ判定

| 条件 | 要否 |
|---|---|
| 4 アカウント作成 + 既存ライセンス割当の読み戻し | 必須 |
| サイト / リスト / 対象行 ID の読み戻し | 必須 |
| 実効権限が権限差分意図と一致 | 必須 |
| 付与差分と撤回手順の確認 | 必須 |
| ③の拒否・許可試験の実施 | **しない**（別 GO） |
| 独立確認者による再検証 | **しない**（担当 TBD） |

判定:

```text
② PASS candidate: 上記必須が揃い、停止条件に未該当
② HOLD: いずれか不足、または停止条件該当
③: 別 GO まで保留
```

---

## 5. 禁止・対象外（再掲）

```text
Cloud Agent / Background Agent による Entra・SharePoint・M365 mutation
Background Agent 契約への例外
既存サイト（severe-support-isogo / severe-support-honmoku 等）の変更
既存組織グループの変更・代用
本番データ・本番権限・App Catalog・Deploy
ライセンス追加購入
物理削除を伴う「片付け」の勝手な実施（撤回は付与差分の ACL 解除に限定し、サイト削除は別判断）
③の権限試験実行
パスワード / 一時パスワード / 復旧コード / token / Cookie / Secret を
  私有保管分を含むすべての試験証跡へ記録すること
（認証資格情報は組織承認の資格情報管理手段のみ）
```

---

## 6. 次工程（本文書の外）

1. 安武が本 runbook に従い管理者環境で②を実行し、読み戻し様式を埋める
2. ② PASS candidate 後、独立確認担当を決定（現時点 TBD）
3. ③ 権限試験は **別 GO** が発行されるまで保留
