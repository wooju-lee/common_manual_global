---
source_hash: "77ed879971"
sidebar_label: Maersk WMS連携プロセス
sidebar_position: 1
author: Wooju(Landa)
created: "2026-10-22"
updated: "2026-12-01"
countries: [jp]
---

import ProcessFlow from '@site/src/components/ProcessFlow';

# 📍 Maersk WMS連携プロセス

> JP物流倉庫（Maersk WMS）とIPOSがやり取りするデータと送信タイミングを案内します。
>
> パス : <span className="path-badge">IPOS > Logistics Management</span>

<div className="blockquote-mint">

> **JP基準の案内** : JPの物流はIIC BOではなく**IPOS**で管理します。<br/>この文書のメニュー・画面はすべてIPOS基準です。

</div>

## 👉 連携の全体像

| 区分 | 方向 | いつ送信されますか？ | 処理主体 |
|---|---|---|---|
| **商品マスター** | IPOS → Maersk | 毎日 01:00（JST） | 自動 |
| **取引先マスター** | IPOS → Maersk | 毎日 01:00（JST） | 自動 |
| **入庫指示** | IPOS → Maersk | SAPからASN（船積情報）を受信後、30分間隔 | 自動 |
| **出庫指示** | IPOS → Maersk | 出庫登録後すぐ | 運営者が登録 → 自動送信 |
| **返品入庫指示** | IPOS → Maersk | 返品登録後すぐ | 運営者が登録 → 自動送信 |
| **在庫調整** | Maersk → IPOS | Maerskで廃棄などの調整を処理したとき | 自動 |

- Maersk → IPOSに入ってくるデータは<mark>**在庫調整の1種類**</mark>のみです。それ以外はすべてIPOSからMaerskへ送信します。

## 1. マスター送信（商品・取引先）

- 毎日 **01:00（JST）** にIPOSのマスターがMaerskへ自動送信されます。
  - 商品マスター : GM（1100）、TB（1200）
  - 取引先マスター : JPの取引先
- 定時前に急ぎで送信が必要な場合は、開発チームに手動送信を依頼します。

## 2. 入庫指示（海外 → 物流倉庫）

<ProcessFlow
  steps={[
    {no: '1', title: 'ASN受信', desc: 'SAPから船積情報（ASN）をIPOSへ送信', statuses: [
      {k: '処理主体', v: '自動'},
    ]},
    {no: '2', title: '入庫予定の作成', desc: ['30分間隔でASNを入庫予定に変換', '• JPの納品先（C1009、C2002）のみ対象'], statuses: [
      {k: '処理主体', v: '自動'},
    ]},
    {no: '3', title: 'Maersk入庫指示', desc: '入庫予定の情報をMaerskへ送信', statuses: [
      {k: '処理主体', v: '自動'},
    ]},
  ]}
/>

- 受信したASNは <span className="path-badge">IPOS > Logistics Management > Incoming Inventory Management</span> で確認します。
- Maerskへの入庫指示が漏れた場合は、**Invoice番号またはB/L番号**を伝えて開発チームに再送信を依頼します。

## 3. 出庫指示（物流倉庫 → 店舗・B2B・B2C）

次のいずれかで出庫を登録すると、すぐにMaerskへ出庫指示が送信されます。

| 登録方法 | 説明 | 備考 |
|---|---|---|
| **在庫移動登録** | 物流倉庫 → 店舗の移動登録（画面 / Excel） | |
| **出庫オーダーのExcelアップロード** | <span className="path-badge">Order Management</span> → **Import** | • Doc Type `N` = B2B<br/>• Doc Type `E` = B2C |

- Excelアップロード中にエラーが出るとIPOSには何も保存されませんが、<mark>**エラー行より前のオーダーはすでにMaerskへ送信されている可能性があります。**</mark> 再アップロードの前にITに確認します。
  - 登録基準とエラー対応は 👉 **[Order · Transfer Guide へ](./order-transfer-guide-jp)**

## 4. 返品入庫指示（店舗 → 物流倉庫）

- 店舗 → 物流倉庫の返品移動を登録すると、Maerskへ返品入庫指示が自動送信されます。
  - 画面で登録、または <span className="path-badge">Return Management</span> → **Import** でExcelアップロード
- 送信が漏れた場合は、**Invoice番号**を伝えて開発チームに再送信を依頼します。

## 5. 在庫調整（廃棄など）

<ProcessFlow
  steps={[
    {no: '1', title: 'Maerskで調整処理', desc: 'Maerskで廃棄などの在庫調整を処理', statuses: [
      {k: '処理主体', v: 'Maersk'},
    ]},
    {no: '2', title: 'IPOSで受信・反映', desc: ['調整内容をIPOSへ自動送信', '• 受信後すぐ在庫に反映（承認ステップなし）'], statuses: [
      {k: '処理主体', v: '自動'},
    ]},
    {no: '3', title: 'マイナス補正', desc: ['調整後に倉庫在庫がマイナスになった場合', '• 不足数量分をオンライン倉庫（1000）の在庫から差し引き', '• 物流倉庫の在庫は0に合わせる'], statuses: [
      {k: '処理主体', v: '自動（該当時）'},
    ]},
    {no: '4', title: '履歴の確認', desc: 'Inventory Modification Record で照会', statuses: [
      {k: '処理主体', v: '運営者'},
    ]},
  ]}
/>

- IPOSで別途入力しなくても、Maerskで処理した調整が**自動でIPOSの在庫に反映**されます。
- 反映される倉庫はMaerskの在庫ステータスで決まります。

| Maersk在庫ステータス | IPOS倉庫（Sloc） |
|---|---|
| **A**（可用） | 1110 |
| **D**（不良） | 1120 |
| **Q**（品質検査） | 1130 |

- 在庫の増減はMaerskが送る**調整理由コード**で決まります。廃棄のように減算理由として登録されたコードであれば在庫が減ります。
- 反映履歴は <span className="path-badge">IPOS > Logistics Management > Inventory Modification Record</span> で確認します。

<div className="blockquote-warning">

> **IPOSに反映されない場合** : 次の場合はMaerskに失敗を返し、在庫は変わりません。<br/>• すでに受信した調整文書番号（重複）<br/>• IPOSにない商品コード<br/>• IPOSの理由マスターにない理由コード<br/>• A・D・Q以外の在庫ステータス

</div>

<div className="blockquote-gray">

> **廃棄理由コード** : Maerskが廃棄時に送る理由コードが、IPOSの理由マスターに**減算理由**として登録されている必要があります。登録されていれば在庫が正常に差し引かれます。

</div>

## 📋 修正履歴

| 修正日 | 内容 | 修正者 |
|---|---|---|
| 2026-10-22 | JP初版作成（テキスト） | Wooju(Landa) |
| 2026-12-01 | 出庫オーダーのアップロードエラー時、Maerskに送信済みの可能性がある点を訂正 | Wooju(Landa) |
