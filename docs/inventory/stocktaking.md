---
sidebar_label: Stocktaking (실사)
sidebar_position: 6
author: Wooju(Landa)
created: "2026-04-21"
updated: "2026-12-11"
countries: [us]
---

import AnnotatedImage from '@site/src/components/AnnotatedImage';

# 📍 Stocktaking (실사)

> 스토어 로케이션의 실물 재고를 카운트해 전산 재고와 비교하고, 차이를 재고에 반영하는 방법을 안내합니다.<br/>
> 실사는 스토어 · 로케이션 단위로 진행하며, 승인 권한 계정이 확정해야 재고가 바뀝니다.
>
> 경로 : <span className="path-badge">IIC BO > Inventory > Inventory Stocktaking</span>

<div className="blockquote-mint">

> <mark>**US 실사 결과는 NetSuite로 전송되지 않으며, IIC BO 재고에만 반영됩니다.**</mark><br/>
> 단, 온라인 스토어(`US1004`)의 `1000 / SALES` 로케이션 실사를 확정하면 바뀐 재고 수량이 OMS로 전송됩니다.

</div>

## 👉 재고 실사 순서

> **실사 시작** → **실사 수량 입력 / 업로드** → **Save** → **Confirm 또는 Rejected**

| Step | 처리 내용 | 처리 주체 |
|:---:|---|---|
| **1** | 실사 시작 (대상 스토어 선택) → `In Progress`<br/>시작 시점의 실재고가 전산 재고로 고정됩니다 | 👤 스토어 |
| **2** | 실사 수량 입력 또는 엑셀 업로드 → **Save** → `Saved` | 👤 스토어 |
| **3** | 실사 확정(**Confirm**) 또는 반려(**Rejected**) → `Completed` | 👤 승인 권한 계정 |
| **4** | 확정 시 차이 수량만큼 실재고 가감 + 실사 조정 내역 생성 | ⚙️ 자동 |

<div className="blockquote-warning">

> <mark>**실사 중에는 해당 스토어 로케이션의 재고 조정 · 이동 · 출고 · 수기 매출 업로드가 차단되며, 입고와 판매는 그대로 처리됩니다.**</mark><br/>
> 같은 로케이션에 확정 대기 중인 재고 조정이나 진행 중인 다른 실사가 있으면 실사를 시작할 수 없습니다.

</div>

## 1. 실사 목록 조회

<AnnotatedImage
  src={require('./img/stocktaking-us-01.png').default}
  alt="Inventory Stocktaking 목록 — Status · Processing Result 조건과 Start Stocktaking 버튼"
  boxes={[
    {x: 13.3, y: 27.4, w: 21.0, h: 7.6},
    {x: 84.9, y: 52.3, w: 6.4, h: 2.3},
    {x: 52.4, y: 55.9, w: 12.2, h: 37.8},
  ]}
/>

### 검색 조건

| 항목 | 설명 |
|---|---|
| **Brand / BP / Store** | 계정에 권한이 있는 범위에서 선택 (Store는 여러 개 선택 가능) |
| **Status** | 진행 상태 — `In Progress` · `Saved` · `Completed` · `Canceled` |
| **Processing Result** | 처리 결과 — `Unconfirmed` · `Confirmed` · `Rejected` · `Cancel` |
| **Search Period** | `Start Date` · `Save Date` · `Confirm Date` 중 기준 선택<br/>기본값은 실사 시작일 기준 최근 30일입니다 |
| **Keyword** | 실사 ID, 시작 · 저장 · 확정 계정으로 검색 (2자 이상) |

### 상태 구분

| 상황 | Status | Processing Result | 가능한 작업 |
|---|---|---|---|
| 실사 시작 직후 | `In Progress` | `Unconfirmed` | 수량 입력 · 업로드, **Save**, **Cancel Stocktaking** |
| 저장 완료 | `Saved` | `Unconfirmed` | 수량 재입력 · 재업로드, **Save**, **Confirm**, **Rejected** |
| 확정 | `Completed` | `Confirmed` | 조회만 가능 |
| 반려 | `Completed` | `Rejected` | 조회만 가능 |
| 취소 | `Canceled` | `Cancel` | 조회만 가능 |

- 상세 화면 상단에는 `Saved` 상태가 `Save Completed`로 표시됩니다.

### 목록 컬럼

| 항목 | 설명 |
|---|---|
| **ID** | 실사 ID |
| **Start Date / Confirm Date / Save Date** | 실사 시작 · 확정(또는 반려) · 저장 일시 (스토어 타임존) |
| **Status / Processing Result** | 위 상태 구분 참고 |
| **BP Information / Store Information** | 클릭하면 실사 상세 화면으로 이동합니다 |
| **Location Information** | 실사 로케이션 (`1000 / SALES` 또는 `1110 / AVAILABLE`) |
| **Target Product (SKU Unit)** | 실사 시작 시 대상이 된 제품 수 |
| **Adjustment Product (SKU Unit)** | 확정 시 차이가 있었던 제품 수 (확정 전에는 `-`) |
| **Created By / Approved By** | 실사 시작 계정 / 확정 · 반려 계정 |

## 2. 실사 시작

<AnnotatedImage
  maxWidth="720px"
  src={require('./img/stocktaking-us-02.png').default}
  alt="Start Stocktaking 팝업 — Brand · BP · Store 선택 후 로케이션 자동 적용"
  boxes={[
    {x: 6.9, y: 39.2, w: 54.4, h: 7.3},
    {x: 63.5, y: 64.9, w: 12.0, h: 4.6},
    {x: 83.5, y: 84.6, w: 11.3, h: 7.6},
  ]}
/>

1. 목록에서 **Start Stocktaking**을 클릭합니다.
2. **Brand** → **BP** → **Store** 순서로 대상 스토어를 선택합니다.
3. 로케이션은 <mark>**스토어의 `1000 / SALES` 또는 `1110 / AVAILABLE` 로케이션으로 자동 적용**</mark>됩니다.<br/>
   매장은 `1000 / SALES`, 창고는 `1110 / AVAILABLE`이 적용되며, 그 외 로케이션은 실사할 수 없습니다.
4. **Start Stocktaking**을 클릭합니다.<br/>
   `Stocktaking has started successfully.`가 표시되면 해당 로케이션의 재고 제품 전체로 실사 대상 목록이 만들어집니다.

- 시작할 수 없으면 `An adjustment or ongoing stocktaking exists.`가 표시됩니다.<br/>
  같은 로케이션의 확정 대기 재고 조정이나 진행 중인 실사를 먼저 완료해 주세요.

<div className="blockquote-warning">

> <mark>**전산 재고(Inventory Qty)는 실사를 시작한 시점의 실재고로 고정되고, 확정 시에는 차이 수량만 현재 실재고에 더하거나 뺍니다.**</mark><br/>
> 시작 후 처리된 판매 · 입고는 이미 실재고에 반영되어 있으므로, 실사 수량은 시작 시점 기준으로 카운트해 주세요.<br/>
> 시작 후 판매된 제품은 카운트에 포함하고, 시작 후 입고된 제품은 카운트에서 제외해야 차이가 중복 반영되지 않습니다.

</div>

## 3. 실사 수량 입력 및 저장

<AnnotatedImage
  src={require('./img/stocktaking-us-03.png').default}
  alt="Stocktaking Detail (In Progress) — Stocktaking Qty 입력, Adjustment Qty 자동 계산, Save"
  boxes={[
    {x: 44.8, y: 47.1, w: 8.7, h: 16.8},
    {x: 61.2, y: 47.1, w: 16.6, h: 7.3},
    {x: 94.6, y: 39.2, w: 2.9, h: 2.3},
  ]}
/>

1. 목록에서 실사 건의 **BP Information** 또는 **Store Information**을 클릭해 상세 화면으로 이동합니다.
2. 제품별 **Stocktaking Qty**(실사 수량)에 실제 카운트한 수량을 입력합니다.<br/>
   여러 제품을 한 번에 입력하려면 엑셀 업로드를 사용합니다. (👉 4. 실사 수량 엑셀 업로드)
3. **Save**를 클릭합니다.<br/>
   저장하면 상태가 `Saved`로 바뀌며, 확정 · 반려 전까지는 수정 후 다시 저장할 수 있습니다.

### ⚖️ 재고 차이 발생 시

| 경우 (전산 재고 `336` 기준) | 실사 수량 | 조정 수량 | 실사 사유 |
|---|:---:|:---:|---|
| **실물이 적은 경우** | `335` | `-1` (파란색) | `STK002` 자동 설정 |
| **실물이 많은 경우** | `337` | `+1` (빨간색) | `STK002` 자동 설정 |
| **같은 경우** | `336` | `0` | 입력 불가 (빈값) |

- **Adjustment Qty**(조정 수량)는 실사 수량 − 전산 재고로 자동 계산됩니다.
- 차이가 있으면 **Stocktaking Reason**(실사 사유)에 `STK002`가 자동 설정되며, 필요하면 다른 `STK` 사유로 바꿀 수 있습니다.
- 모든 제품에 실사 수량을 입력해야 저장할 수 있으며, 빠진 제품이 있으면 `This field is required.`가 표시됩니다.
- 실사 수량은 <mark>**0 이상의 정수**</mark>만 저장할 수 있고, **Remarks**(비고)는 255자까지 입력할 수 있습니다.
- 실사 대상 목록에 없는 제품은 화면에서 추가할 수 없으며, 엑셀 업로드로만 추가할 수 있습니다.

## 4. 실사 수량 엑셀 업로드

<AnnotatedImage
  maxWidth="560px"
  src={require('./img/stocktaking-us-04.png').default}
  alt="Stocktaking Upload 팝업 — Download Upload Template, 파일 선택, Register"
  boxes={[
    {x: 66.8, y: 31.2, w: 24.4, h: 6.5},
    {x: 10.0, y: 38.1, w: 80.0, h: 32.3},
    {x: 42.1, y: 76.5, w: 15.8, h: 11.2},
  ]}
/>

1. 상세 화면에서 **Stocktaking Upload**를 클릭합니다.
2. **Download Upload Template**을 클릭해 해당 실사 건의 양식을 내려받습니다.
3. 실제 카운트 수량과 다른 제품의 **Stocktaking Qty**를 수정합니다.
4. 작성한 파일(.xlsx / .xls, 최대 5MB)을 선택한 뒤 **Register**를 클릭합니다.

### 📝 양식 작성 방법

| 컬럼 | 필수 여부 | 입력 내용 |
|---|:---:|---|
| **Store Code** | **필수** | 실사 건의 스토어 코드 (수정 불가) |
| **Location Code** | **필수** | 실사 건의 로케이션 코드 (수정 불가) |
| **Product Code** | **필수** | 실사 대상 제품 코드 (수정 불가) |
| **Stock Qty** | **필수** | 실사 시작 시점의 전산 재고 (수정 불가) |
| **Stocktaking Qty** | **필수** | • 실제 카운트한 수량 (정수)<br/>• <mark>**전산 재고와 같은 값으로 채워져 있어**</mark>, 차이가 있는 제품만 수정 |
| **Adjustment Reason** | 선택 | • 드롭다운의 `STK` 사유 코드 선택<br/>• 빈값이면 차이가 있는 제품에 `STK002` 자동 설정<br/>• 차이가 없는 제품은 <mark>**반드시 빈값**</mark> |
| **Remarks** | 선택 | 비고 |

- 양식에 있는 <mark>**기존 제품 행은 삭제하지 않아야 하며**</mark>, 한 행이라도 빠지면 업로드되지 않습니다.
- 실사 대상 목록에 없는 제품은 행을 추가하고, **Stock Qty**는 `0`으로 입력합니다.
- 같은 제품 코드를 여러 행에 입력할 수 없습니다.

<div className="blockquote-warning">

> <mark>**업로드하면 화면에서 저장하지 않은 입력값은 사라지고, 업로드한 값으로 덮어씁니다.**</mark><br/>
> `In Progress` 상태에서는 업로드 후 **Save**를 클릭해야 `Saved`가 됩니다.<br/>
> `Saved` 상태에서 업로드하면 저장 없이 업로드한 값이 바로 확정 대상이 됩니다.

</div>

<div className="blockquote-gray">

> 오류가 있으면 파일 전체가 등록되지 않고 오류 메시지가 표시됩니다.<br/>
> 상세 화면의 **Excel Export** 파일은 양식이 달라 업로드에 사용할 수 없으니, 반드시 **Download Upload Template** 양식을 사용해 주세요.

</div>

## 5. 실사 확정 / 반려

<AnnotatedImage
  src={require('./img/stocktaking-us-05.png').default}
  alt="저장 완료(Save Completed) 상태의 Stocktaking Detail — Rejected / Confirm 버튼"
  boxes={[
    {x: 11.8, y: 13.5, w: 5.6, h: 2.2},
    {x: 72.7, y: 39.2, w: 7.9, h: 2.3},
  ]}
/>

- **Confirm** / **Rejected** 버튼은 Inventory Stocktaking 메뉴의 <mark>**승인(Approval) 권한**</mark>이 있는 계정에만 `Saved` 상태에서 표시됩니다.
- 확정 전에 모든 제품의 실사 수량이 입력되어 있어야 합니다.

| 버튼 | 결과 |
|---|---|
| **Confirm** | • <mark>**제품별 차이 수량(실사 수량 − 시작 시점 전산 재고)만큼 현재 실재고를 더하거나 뺍니다**</mark><br/>• Inventory Adjustment의 `Stocktaking Adjustment` 탭에 확정 상태의 조정 내역이 생성됩니다<br/>• `Completed` / `Confirmed`로 바뀌고 실사 중 차단이 해제됩니다 |
| **Rejected** | • 재고 반영 없이 결과만 기록으로 남습니다<br/>• `Completed` / `Rejected`로 바뀌고 실사 중 차단이 해제됩니다 |

### 확정 (Confirm)

**Confirm** 클릭 → 확인 팝업에서 **Confirm**을 클릭합니다.

<AnnotatedImage
  maxWidth="560px"
  src={require('./img/stocktaking-us-06.png').default}
  alt="Confirm Stocktaking? 확인 팝업"
  boxes={[
    {x: 80.2, y: 63.3, w: 12.3, h: 18.0},
  ]}
/>

### 반려 (Rejected)

**Rejected** 클릭 → 확인 팝업에서 **Rejected**를 클릭합니다.

<AnnotatedImage
  maxWidth="480px"
  src={require('./img/stocktaking-us-07.png').default}
  alt="Rejected 확인 팝업"
  boxes={[
    {x: 74.7, y: 56.7, w: 16.9, h: 22.0},
  ]}
/>

- 확정되면 재고 원장에 `Stocktaking Adjustment` 유형으로 처리 전 · 처리 · 처리 후 수량이 기록됩니다.<br/>
  👉 **[Inventory Ledger 바로가기](/docs/inventory/inventory-ledger)**

<div className="blockquote-warning">

> <mark className="mark-red">**확정 · 반려한 실사는 되돌릴 수 없습니다.**</mark><br/>
> 차이를 다시 맞춰야 하면 새 실사를 시작하거나 재고 조정으로 처리해 주세요.<br/>
> 확정 시 마이너스 여부를 확인하지 않으므로, 시작 후 판매분을 카운트에서 빠뜨리면 실재고가 마이너스가 될 수 있습니다.

</div>

## 6. 실사 취소

<AnnotatedImage
  src={require('./img/stocktaking-us-03.png').default}
  alt="Stocktaking Detail 하단 Cancel Stocktaking 버튼"
  boxes={[
    {x: 91.9, y: 91.0, w: 6.9, h: 2.1},
  ]}
/>

`In Progress` 상태에서만 하단의 **Cancel Stocktaking**으로 취소할 수 있습니다.<br/>
확인 팝업에서 **Yes, Cancel**을 클릭하면 <mark>**재고에 반영되지 않고 `Canceled` 상태로 종료**</mark>되며, 실사 중 차단이 해제됩니다.

<div className="blockquote-gray">

> <mark>**`Saved` 상태에서는 취소할 수 없습니다.**</mark><br/>
> 저장한 실사를 종료하려면 승인 권한 계정에 반려(**Rejected**)를 요청해 주세요.

</div>

<div className="qna-section">

## ❓ FAQ

> **Q. 실사를 시작하면 어떤 작업이 막히나요?**
>
> A. 실사 중인 스토어 로케이션에서는 재고 조정 등록 · 확정, 재고 이동(출발 · 도착 모두), 출고 등록과 출고 요청 처리, 수기 매출 업로드가 차단됩니다.<br/>
> 입고 확정과 POS · 온라인 판매는 그대로 처리되며, 실사를 확정 · 반려 · 취소하면 차단이 해제됩니다.

> **Q. Save를 눌렀는데 저장되지 않아요.**
>
> A. 모든 제품에 <u>실사 수량</u>이 입력되었는지, <u>마이너스 값</u>이 없는지 확인해 주세요.<br/>
> 실사 수량은 0 이상만 저장할 수 있으며, 마이너스 값이 있으면 `Stocktaking quantity must be at least 0.`가 표시됩니다.

> **Q. 엑셀 업로드 시 오류가 발생해요.**
>
> A. 표시된 메시지에 따라 아래 내용을 확인해 주세요.
>
> | 메시지 | 확인할 내용 |
> |---|---|
> | `Excel file is missing existing product codes` | 양식의 기존 제품 행이 삭제됨 |
> | `Stock quantity mismatch for product` | **Stock Qty** 값이 수정됨 |
> | `Excel file contains duplicate product codes` | 같은 제품 코드가 여러 행에 입력됨 |
> | `Excel file contains product codes that do not exist` | 존재하지 않는 제품 코드가 입력됨 |
> | `Adjustment reason must be null for product` | 차이가 없는 제품에 사유가 입력됨 |
> | `Excel file contains invalid adjustment reason codes` | `STK` 실사 사유가 아닌 코드가 입력됨 |
> | `Excel file is missing stocktaking quantities for products` | **Stocktaking Qty**가 비어 있거나 정수가 아님 |
> | `Excel Store Codes ... do not match` / `Excel Location Codes ... do not match` | 다른 실사 건의 스토어 · 로케이션 코드가 입력됨 |
> | `Only Excel files can be uploaded.` | .xlsx / .xls 파일이 아님 |

</div>

## 📋 수정 이력

| 수정일자 | 내용 | 수정자 |
|---|---|---|
| 2026-04-21 | 최초 작성 | Wooju(Landa) |
| 2026-12-11 | US 실사 매뉴얼 작성 (실사 순서 · 엑셀 업로드 · 확정 반영 기준) | Wooju(Landa) |
