---
source_hash: "b39612d15c"
sidebar_label: オーダー・在庫移動の登録ガイド
sidebar_position: 2
author: Wooju(Landa)
created: "2026-12-01"
updated: "2026-12-01"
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
| **物流倉庫 → 店舗・取引先・顧客** | **Order Management** › Import | Excelで出庫指示<br/>• 出庫ロケーション : 基本は `1110`（下記のロケーション基準）<br/>👉 下記 **1. オーダーのアップロード** |
| **店舗 → 別の店舗** | ① **Transfer Request**<br/>② **Transfer Registration**<br/>③ **Transfer In** | ① 受け取る店舗が依頼<br/>② 送る店舗が出庫登録<br/>③ 受け取る店舗が入庫確定<br/>👉 下記 **2. Transfer** |
| **店舗 → 物流倉庫（返品）** | **Return Management** › Import（推奨）<br/>または **Transfer Registration** | 受け取るロケーションは <mark>**`1130` QUALITY**</mark><br/>• Import : 自動で指定<br/>• Transfer Registration : 手動で選択 |
| **同じ店舗内のロケーション** | **Transfer Registration** | 登録すると入庫まで自動で処理 |
| **ロケーション移動（複数件）** | **Stock transfer batch Registration** › Import | Excelで一括登録（店舗 → 別の店舗は不可） |

- 返品は登録後すぐにMaerskへ返品入庫指示が送信され、入庫確定は物流倉庫（Maersk）が行います。

**物流倉庫のロケーション基準**

| ロケーション | 意味 | 使われる場面 |
|---|---|---|
| `1110` AVAILABLE | 可用倉庫 | • オーダー出庫の基本ロケーション（Shipping Sloc Codeが空欄の場合）<br/>• 取引先・顧客（B2C）のオーダーは<mark>**常に `1110` から出庫**</mark> |
| `1120` DAMAGE | 不良倉庫 | オーダー・返品の基本ロケーションとしては使わない |
| `1130` QUALITY | 待機倉庫（返品検品待ち） | 店舗 → 物流倉庫の返品を<mark>**受け取るロケーション**</mark> |
| `1140` PS | PS倉庫 | 店舗（B2B）のオーダーをPS在庫から出すときにShipping Sloc Codeで指定<br/>• <mark>**開発反映中・本番反映後に使用**</mark> |

- 番号の例 : オーダー `STM261202GM05` ・ Transfer `STM2612020013`

<div className="spaced-sections">

## 1. オーダーのアップロード（物流倉庫 → 店舗・取引先・顧客）

<ProcessFlow
  steps={[
    {no: '1', title: 'テンプレート取得', desc: ['Order Management → Import', '→ Download Formatで最新のテンプレート'], statuses: [
      {k: '処理主体', v: '運営者'},
    ]},
    {no: '2', title: '3行目から入力', desc: ['1行目のヘッダー・2行目の説明はそのまま', '• 1つのオーダーにまとめる行は連続して並べる'], statuses: [
      {k: '処理主体', v: '運営者'},
    ]},
    {no: '3', title: 'Upload', desc: ['オーダーごとにMaerskへ出庫指示をすぐ送信', '• 結果の件数を確認'], statuses: [
      {k: '処理主体', v: '運営者 → 自動'},
    ]},
    {no: '4', title: '出庫の確認', desc: '物流倉庫が出庫すると、一覧のWMS Shipping Dateが入る', statuses: [
      {k: '処理主体', v: 'Maersk'},
    ]},
  ]}
/>

### Excelの作成基準

- コード・数量・DocTypeは半角英数字で入力し、日本語は住所と名前にのみ使います。
- <mark>**途中に空白行を入れません。**</mark> 空白行の下にデータが残っていると、アップロード全体が拒否されます。

| 列 | 説明 | 必須 | 備考 |
|---|---|---|---|
| **Shipping request Date** | 出庫依頼日 | **必須** | • `yyyymmdd` の8桁、文字列の書式（例 : `20261202`）<br/>• 日付書式のセルは別の値で保存され、一覧の日付検索でヒットしない |
| **Client Name** | 受取人・取引先の名前 | B2Cは**必須** | |
| **Order Reason** | 出庫理由コード | **必須** | 数字のコード。DocTypeと対応している必要あり（N → B2B理由、E → B2C理由） |
| **Delivery Type** | 配送方法 | **必須** | L1 バイク便 ・ L2 宅配便 ・ L3 社内便 ・ L4 輸出 ・ L5 当日配送 |
| **Item Code** | 品番 | **必須** | IPOSに登録された品番 |
| **Request Shipping Qty** | 出庫依頼数量 | **必須** | 出庫倉庫ロケーションの在庫より多いとエラー |
| **Shipping Account Code** | 送り先コード | **必須** | • <mark>**店舗コードならB2B**</mark>（店舗への入庫移動）<br/>• 店舗でなければ取引先（BP）コードとみなし **B2C**（在庫を差し引き） |
| **Region ~ Contact2** | 住所・連絡先 | B2Cは**必須** | |
| **Remarks** | 備考 | 任意 | Maerskにも一緒に送信 |
| **DocType** | オーダー種別 | **必須** | `N` = B2B（店舗）、`E` = B2C（取引先・顧客） |
| **Sloc Code** | 受け取る店舗のロケーション | 任意 | B2Bのみ使用。空欄ならその店舗の最初のロケーション |
| **Shipping Sloc Code** | 出庫する倉庫のロケーション | 任意 | B2Bのみ使用。空欄なら `1110`（B2Cは常に `1110`） |

### 作成例

Download Formatのテンプレートは1行目がヘッダー、2行目が説明で、<mark>**3行目からデータ**</mark>を入力します。<br/>以下は、店舗1か所に品目2点（B2Bオーダー1件）、顧客1名に品目1点（B2Cオーダー1件）を送る例です。

| 列 | ヘッダー（1行目） | 3行目・店舗 | 4行目・店舗 | 5行目・顧客 |
|:---:|---|---|---|---|
| A | Shipping request Date | `20261202` | `20261202` | `20261202` |
| B | Client Name | | | `山田 太郎` |
| C | Order Reason | 〈B2B理由コード〉 | 〈B2B理由コード〉 | 〈B2C理由コード〉 |
| D | Delivery Type | `L2` | `L2` | `L2` |
| E | Item Code | 〈品番A〉 | 〈品番B〉 | 〈品番A〉 |
| F | Request Shipping Qty | `5` | `3` | `1` |
| G | Shipping Account Code | `JP1001` | `JP1001` | `c1009` |
| H | Region | | | `東京都` |
| I | Address | | | `渋谷区神宮前1-2-3` |
| J | Detailed Address | | | `4F` |
| K | Zip Code | | | `150-0001` |
| L | Contact1 | | | `03-0000-0000` |
| M | Contact2 | | | |
| N | Remarks | | | |
| O | DocType | `N` | `N` | `E` |
| P | Sloc Code | | | |
| Q | Shipping Sloc Code | | | |

- 〈 〉は実際の理由コード・品番に置き換える箇所です。空欄はそのまま空けておきます。
- 3・4行目は送り先・日付・出庫ロケーションが同じため**オーダー1件**、5行目は**別のオーダー**になり、結果は `3 row(s) uploaded.` です。
- P・Qを空欄にすると、受け取るロケーションは店舗の最初のロケーション、出庫ロケーションは `1110` になります。

### オーダー番号がまとまる基準

上から順に読み、<mark>**直前の行と下記の値がすべて同じなら同じオーダー**</mark>にまとめ、1つでも違えば新しいオーダー番号を作ります。<br/>同じ送り先でも間に別の行が入るとオーダーが分かれるため、アップロード前に**送り先 → 日付の順に並べ替え**ます。

| 種別 | 同じオーダーにまとまる条件（連続する行） |
|---|---|
| **B2B**（店舗コード） | Shipping Account Code + Shipping request Date + Shipping Sloc Code |
| **B2C**（BPコード） | Client Name + Address + Shipping request Date |

### アップロード結果のメッセージ

アップロード後に画面に表示されるメッセージごとの対応です。

| 画面のメッセージ | 意味 | 対応 |
|---|---|---|
| `N row(s) uploaded.` | すべて登録され、Maerskへの送信も完了 | ファイルの行数とNが同じか確認 |
| `504` / 応答なし | 画面の待ち時間が切れただけで、サーバーは最後まで登録する | 再アップロードせず、数分後にRegistration Date = 今日で照会 |
| `Row N : … Nothing has been uploaded.` | 事前チェックで止まり、何も登録されていない | N行目を直して再アップロード |
| `File Type Mismatch at column N` | ヘッダー名がテンプレートと違う | Download Formatのテンプレートを使う |
| その他のエラー | 下記の**途中エラー** | ITに問い合わせ |

**途中エラー**は、`Nothing has been uploaded` なしで表示される次のメッセージです。

| 画面のメッセージ | 原因 |
|---|---|
| `The shipping store is out of stock.` | 出庫倉庫ロケーションの在庫不足 |
| `Not found product.` | 存在しない品番 |
| `Not found warehouse. …` | Shipping Sloc Codeがそのブランドの倉庫にない |
| `Not Found! (コード)` | Shipping Account Codeが店舗でもBPでもない |
| `please check Delivery Type` | Delivery TypeがL1〜L5ではない |

<div className="blockquote-warning">

> 途中エラーが出るとIPOSには何も残りませんが、<mark>**エラー行より前にあったオーダーはすでにMaerskへ送信されている可能性があります。**</mark><br/>修正したファイルをそのまま再アップロードすると同じ出庫が二重に入る可能性があるため、再アップロードの前にメッセージとファイルをITに共有します。

</div>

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
