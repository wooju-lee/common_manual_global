---
source_hash: "21aff4ab67"
sidebar_label: オーダー・在庫移動の登録ガイド
sidebar_position: 2
author: Wooju(Landa)
created: "2026-12-01"
updated: "2026-12-08"
countries: [jp]
---

import ProcessFlow from '@site/src/components/ProcessFlow';

# 📍 オーダー・在庫移動の登録ガイド

> 物流倉庫の出庫オーダーと店舗の在庫移動を登録するときの基準を案内します。
>
> パス : <span className="path-badge">IPOS > Logistics Management > Order Management</span> <span className="path-badge">IPOS > Inventory Transfer</span>

<div className="blockquote-mint">

> **JP基準の案内** : オーダーと移動は登録した時点で在庫とMaersk（WMS）への指示に反映され、IPOSの画面から取消・削除できません。<br/>登録前に、この文書の基準でもう一度確認します。

</div>

## 👉 どのメニューを使いますか？

送り元と送り先によって使うメニューが決まります。<br/>メニューを間違えると、Maerskに指示が届かなかったり、在庫の場所がずれたりします。

| 送り元 → 送り先 | メニュー | 処理方法 |
|---|---|---|
| **物流倉庫 → 店舗・取引先・顧客** | **Order Management** › Import | Excelで出庫指示<br/>👉 下記 **1. オーダーのアップロード** |
| **店舗 → 別の店舗** | ① **Transfer Request**<br/>② **Transfer Registration**<br/>③ **Transfer In** | ① 受け取る店舗が依頼<br/>② 送る店舗が出庫登録<br/>③ 受け取る店舗が入庫確定<br/>👉 下記 **2. Transfer** |
| **店舗 → 物流倉庫（返品）** | **Return Management** › Import（推奨）<br/>または **Transfer Registration** | 受け取るロケーションは <mark>**`1130` QUALITY**</mark><br/>• Import : 自動で指定<br/>• Transfer Registration : 手動で選択 |
| **同じ店舗内のロケーション** | **Transfer Registration** | 登録すると入庫まで自動で処理 |
| **ロケーション移動（複数件）** | **Stock transfer batch Registration** › Import | Excelで一括登録（店舗 → 別の店舗は不可） |

- 返品は登録後すぐにMaerskへ返品入庫指示が送信され、入庫確定は物流倉庫（Maersk）が行います。

**物流倉庫のロケーション（GM・TB共通）**

| ロケーション | 意味 | 使う場面 |
|---|---|---|
| `1110` AVAILABLE | 可用倉庫 | オーダー出庫の基本ロケーション |
| `1120` DAMAGE | 不良倉庫 | オーダー・返品には使わない |
| `1130` QUALITY | 返品検品待ち | 店舗 → 物流倉庫の返品を受け取るロケーション |
| `1140` PS | PS倉庫 | PS在庫を店舗へ出庫するときだけ、オーダーExcelのQ列に入力 |

<div className="spaced-sections">

## 1. オーダーのアップロード（物流倉庫 → 店舗・取引先・顧客）

<ProcessFlow
  steps={[
    {no: '1', title: 'テンプレート取得', desc: ['Order Management → Import', '→ Download Format'], statuses: [
      {k: '処理主体', v: '運営者'},
    ]},
    {no: '2', title: 'Excel作成', desc: ['3行目から入力', '• 同じオーダーで送る行は連続して並べる'], statuses: [
      {k: '処理主体', v: '運営者'},
    ]},
    {no: '3', title: 'Upload', desc: ['オーダーごとにMaerskへ出庫指示をすぐ送信', '• 結果のメッセージを確認'], statuses: [
      {k: '処理主体', v: '運営者 → 自動'},
    ]},
    {no: '4', title: '出庫', desc: '物流倉庫が出庫すると、一覧のWMS Shipping Dateが入る', statuses: [
      {k: '処理主体', v: 'Maersk'},
    ]},
  ]}
/>

### Excelの作成

1行目のヘッダー・2行目の説明はそのままにして、<mark>**3行目から**</mark>入力します。テンプレートはGM・TB共通です。<br/>店舗へ送る場合はB2B（`N`）、取引先・顧客へ送る場合はB2C（`E`）です。

| 列 | ヘッダー | 入力値（例） | 店舗（B2B） | 取引先・顧客（B2C） |
|:---:|---|---|:---:|:---:|
| A | Shipping request Date | 出庫依頼日 `20261208`（文字列の書式） | **必須** | **必須** |
| B | Client Name | 受取人・取引先の名前 | 任意 | **必須** |
| C | Order Reason | 出庫理由コード（B2B・B2Cで理由が異なる） | **必須** | **必須** |
| D | Delivery Type | `L1` バイク便 ・ `L2` 宅配便 ・ `L3` 社内便 ・ `L4` 輸出 ・ `L5` 当日配送 | **必須** | **必須** |
| E | Item Code | 品番 | **必須** | **必須** |
| F | Request Shipping Qty | 数量 | **必須** | **必須** |
| G | Shipping Account Code | 送り先コード（店舗 `JP1001` ・ 取引先BPコード） | **必須** | **必須** |
| H~M | Region ~ Contact2 | 住所・連絡先（日本語で入力可） | 空欄 | **必須** |
| N | Remarks | 備考（Maerskにも送信） | 任意 | 任意 |
| O | DocType | オーダー種別 | `N` | `E` |
| P | Sloc Code | 受け取る店舗のロケーション（空欄なら最初のロケーション） | 任意 | 空欄 |
| Q | Shipping Sloc Code | 出庫する倉庫のロケーション（空欄なら `1110`） | PS在庫のみ `1140` | 空欄 |

### 必ず守ること

- **途中に空白行を入れません。** 空白行の下にデータが残っていると、アップロード全体が拒否されます。
- **同じオーダーで送る行は連続して並べます。** 直前の行と送り先・日付・Q列がすべて同じなら1つのオーダー、1つでも違えば新しいオーダーになります。（B2Cは名前・住所・日付）
- **PS在庫を送るときだけQ列に `1140` を入れます。** 同じ店舗・日付でも `1110` の行と `1140` の行は別のオーダーになるため、分けてまとめておきます。
- **`504` が出ても再アップロードしません。** サーバーは最後まで登録するため、数分後にRegistration Date = 今日で照会します。
- **登録したオーダーはIPOSで取消・削除できません。** 間違えた場合は再アップロードせず、👉 **3. 間違えて登録したとき**を確認します。

### アップロード結果のメッセージ

| 画面のメッセージ | 対応 |
|---|---|
| `N row(s) uploaded.` | 完了。ファイルの行数とNが同じか確認 |
| `Row N : … Nothing has been uploaded.` | 何も登録されていない。N行目を直して再アップロード |
| `File Type Mismatch at column N` | Download Formatのテンプレートで作り直す |
| `504` / 応答なし | 再アップロードせず、数分後に照会 |
| その他のメッセージ<br/>（`out of stock` ・ `Not found …` など） | 前のオーダーはすでにMaerskへ送信されている可能性あり<br/><mark>**再アップロードせず**</mark>、メッセージ・ファイルをITに共有 |

## 2. Transfer（在庫移動）

店舗が関わる移動は、依頼 → 登録 → 入庫確定の順で進めます。

<ProcessFlow
  steps={[
    {no: '1', title: 'Transfer Request', desc: ['送る店舗・品目・依頼数量を入力', '• 在庫の変化なし'], statuses: [
      {k: '処理主体', v: '受け取る店舗'},
      {k: 'Status', v: 'READY'},
    ]},
    {no: '2', title: 'Transfer Registration', desc: ['実際の出庫数量・配送情報を保存', '• 送り元の在庫をすぐ差し引き'], statuses: [
      {k: '処理主体', v: '送る店舗'},
      {k: 'Status', v: ['READY', 'REGISTRATION']},
    ]},
    {no: '3', title: 'Transfer In', desc: ['現物を受け取ってConfirm', '• 送り先の在庫が増加'], statuses: [
      {k: '処理主体', v: '受け取る店舗'},
      {k: 'Status', v: ['REGISTRATION', 'CONFIRM']},
    ]},
  ]}
/>

- 進捗は <span className="path-badge">Transfer Status</span> で照会のみ行います。処理ボタンはありません。

### 必ず守ること

- **店舗 → 別の店舗はTransfer Requestから始めます。** 依頼なしでRegistrationから行うと、受け取る店舗が把握していない移動が発生します。
- **返品は受け取るロケーションを `1130` QUALITY にします。** Transfer Registrationの画面は他のロケーションを止めないため、間違えて登録すると元に戻せません。
- **Registrationは保存後に取り消せません。** 送り先・ロケーション・数量を確認してからSaveを押します。出庫数量は依頼数量を超えられません。
- **Transfer Inは一部入庫ができず、Confirmを押すと確認画面なしですぐ確定します。** 現物の数量が違う場合は確定前に問い合わせます。
- **Method of TransferがPackageの場合は**、Shipping CompanyとTracking No.も一緒に入力します。

<div className="blockquote-gray">

> **Transfer Route**（HQ/RT ・ STORE/RT ・ HQShipment ・ ReturnInbound）は、移動の方向と合っているかをチェックしません。<br/>在庫とMaerskの処理は送り元・送り先のロケーションで決まるため、ロケーションを最も入念に確認します。

</div>

### Excelで一括登録（Stock transfer batch Registration）

一括登録画面の **Format** でテンプレートを取得し、**Import** でアップロードします。<br/>依頼ステップなしで直接REGISTRATIONとして登録され、送り元の在庫がすぐ差し引かれます。

- 1行目がヘッダー、2行目からデータです。ヘッダーは大文字・小文字までテンプレートと同じである必要があります。
- ヘッダーの順番（A〜J列） : `movementRoute` `shippingPlnt` `shippingSloc` `receivingPlnt` `receivingSloc` `trackingNo` `sapCode` `shippingQty` `shippingMethod` `shippingCompany`
- 連続する行のうち、**送り元・送り先（Plant + Slocの4つの値）が同じ行が移動1件**になります。
- 1行でもエラーがあるとファイル全体が登録されません。メッセージのRow番号を直して再アップロードします。

| 列 | 説明 | 必須 | 備考 |
|---|---|---|---|
| **movementRoute** | 移動経路 | **必須** | 画面の表記どおりに入力 : `HQ/RT` `STORE/RT` `HQShipment` `ReturnInbound` |
| **shippingPlnt** ・ **shippingSloc** | 送り元のコード・ロケーション | **必須** | |
| **receivingPlnt** ・ **receivingSloc** | 送り先のコード・ロケーション | **必須** | 返品なら `1130` |
| **trackingNo** | 送り状番号 | 任意 | |
| **sapCode** | 品番 | **必須** | 同じ移動内に同じ品番を2行入れられない |
| **shippingQty** | 出庫数量 | **必須** | 1以上の整数、送り元ロケーションの在庫以下 |
| **shippingMethod** ・ **shippingCompany** | 配送方法・配送会社 | 任意 | |

### よくあるエラー

Excelの一括登録とTransferの画面でよく表示されるメッセージです。

| 画面のメッセージ | 意味・対応 |
|---|---|
| `For returns, you must choose the QUALITY Sloc.` | 返品は受け取るロケーションを `1130` に変更 |
| `Moving between stores requires a request.` | 店舗間の移動はExcelではなくTransfer Requestで |
| `Online stores cannot be moved in stock.` | オンラインストアの在庫は物流倉庫とのみやり取り |
| `The shipping store is out of stock.`<br/>`The shipment quantity is higher than the inventory quantity.` | 送り元ロケーションの在庫より数量が多い |
| `Quantity must be greater than zero.` | 数量が0または空欄。1以上で入力 |
| `The same item appears twice in one movement.` | 同じ移動内の重複した品番を1行にまとめる |
| `please check the movement route.` | movementRouteをHQ/RTのような画面表記にする |
| `Please check the movement status.` | すでに他の人が処理済み。Transfer Statusでステータスを確認 |
| `File Type Mismatch.` | ヘッダーがテンプレートと違う。Formatのテンプレートを使う |

<div className="blockquote-gray">

> **Transfer Setting** のAvailability（Y/N）は変更した時点で保存され、Nにするとそのロケーションがすべての選択リストから消えます。<br/>権限があっても、担当者以外は変更しません。

</div>

</div>

## 3. 間違えて登録したとき

IPOSの画面には、オーダー・移動を削除する機能はありません。<br/>下の表で自分でできることを先に行い、それ以外は **BO_Issue Request (JP)** で依頼します。

| 状況 | 自分でできること |
|---|---|
| **Transfer依頼（READY）の取消** | Transfer Registrationで該当の件を開き、すべての出庫数量を0にして保存 → `closed with a quantity of 0` が表示されれば終了 |
| **Transfer登録（REGISTRATION）以降** | なし。受け取る側がTransfer Inを確定する前に、Transfer No.で依頼 |
| **返品を別のロケーションで登録** | なし。Maerskへの返品入庫指示がすでに送信されているため、すぐに依頼 |
| **オーダーのアップロードエラー・重複** | なし。再アップロードせずに依頼（物流倉庫が出庫する前のほうが戻しやすい） |

- 依頼時に記載すること
  - Order No.またはTransfer No.（範囲の場合は最初の番号・最後の番号・件数）
  - 何が間違っているか（数量、送り先、ロケーション、重複登録など）
  - アップロードしたExcelファイルと画面メッセージのキャプチャ

## 📋 修正履歴

| 修正日 | 内容 | 修正者 |
|---|---|---|
| 2026-12-01 | JP初版作成（IPOSのコード基準、テキスト） | Wooju(Landa) |
| 2026-12-08 | オーダーのアップロードを簡素化（`1140` PS出庫の本番反映、GM・TB共通テンプレート） | Wooju(Landa) |
