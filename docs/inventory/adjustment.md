---
sidebar_label: Adjustment (조정)
sidebar_position: 5

author: Wooju(Landa)
created: "2026-04-21"
updated: "2026-12-11"
countries: [us]
---

import AnnotatedImage from '@site/src/components/AnnotatedImage';

# 📍 Adjustment (조정)

> 파손 · 분실 · 수량 오차 등으로 실물과 맞지 않는 로케이션 재고를 증감 조정하는 방법을 안내합니다.<br/>
> 조정은 **등록 → 승인 권한 계정의 Confirm** 후에 실재고에 반영됩니다.
>
> 경로 : <span className="path-badge">IIC BO > Inventory > Inventory Adjustment</span>

<div className="blockquote-mint">

> <mark>**US는 BO에서 등록한 재고 조정을 NetSuite로 전송하지 않습니다.**</mark><br/>
> 조정 결과는 IIC BO 재고에만 반영됩니다.<br/>
> 단, PS(Product Service) 시스템에서 들어오는 PS Office(US1016) 부품 차감(`ADJ998`)만 NetSuite Inventory Adjustment로 자동 전송됩니다.

</div>

## 👉 재고 조정 순서

> **스토어 / 로케이션 선택** → **제품 선택** → **사유 / 수량 입력 후 등록** → **Confirm 또는 Rejected / Canceled**

| Step | 처리 내용 | 처리 주체 |
|:---:|---|---|
| **1** | 조정할 스토어 / 로케이션 선택 | 👤 스토어 |
| **2** | 조정할 제품 선택 | 👤 스토어 |
| **3** | 조정 사유 · 수량 입력 후 등록 → `Pending`(승인 대기)<br/>감소 수량은 조정 대기로 잡혀 가용재고에서 먼저 빠집니다. | 👤 스토어 |
| **4** | 조정 내용 확인 후 **Confirm**(승인) 또는 **Rejected / Canceled**(반려) | 👤 승인 권한 계정 |
| **5** | `Confirmed`이면 실재고 반영, `Rejected`이면 조정 대기만 해제 | ⚙️ 자동 |

| 권한 | 할 수 있는 일 |
|---|---|
| **조회(Read)** | 조정 목록 · 상세 조회, Excel Export |
| **등록(Write)** | **Adjustment Registration** 버튼으로 조정 등록 (Single / Bulk) |
| **승인(Approval)** | 목록 체크박스 · 상세 화면에서 **Confirm** / **Rejected / Canceled** |

## 1. 조정 목록 조회

<AnnotatedImage
  src={require('./img/adjustment-us-01.png').default}
  alt="Inventory Adjustment 목록 — 탭, Status 검색 조건, Adjustment Registration 버튼"
  boxes={[
    {x: 16.2, y: 15.1, w: 20.8, h: 2.9},
    {x: 39.1, y: 38.0, w: 15.9, h: 2.9},
    {x: 83.0, y: 59.8, w: 8.2, h: 2.4},
  ]}
/>

| 탭 | 설명 |
|---|---|
| **All** | 전체 조정 내역 |
| **Standard Adjustment** | 화면에서 등록한 조정과 시스템이 만든 `ADJ` 사유 조정 (입고 부족분 · PS 차감 포함) |
| **Stocktaking Adjustment** | 재고 실사 확정으로 생성된 조정 (`STK` 사유) |

| 검색 조건 | 설명 |
|---|---|
| **Brand / BP / Store** | 브랜드 → BP → 스토어 순서로 선택 (스토어 복수 선택 가능) |
| **Adjustment Reason** | 조정 사유 (복수 선택 가능) |
| **Status** | `All` / `Pending` / `Rejected` / `Confirmed` |
| **Search Period** | `Registration Date`(등록일) 또는 `Confirm Date`(처리일) 기준, 스토어 현지 시간 기준 (기본: 최근 30일) |
| **Keyword** | BP 코드·명, 스토어 코드·명, 제품 코드·명, 바코드 (2자 이상) |

| 목록 컬럼 | 설명 |
|---|---|
| **Adjustment Registered Date** | 등록 일시 (스토어 타임존) |
| **Status** | `Pending`(승인 대기) / `Confirmed`(확정) / `Rejected`(반려) |
| **Product Info** | 클릭하면 `Inventory Adjustment Detail`(상세) 화면이 열립니다. |
| **Qty Before Adjustment** | 등록 시점의 가용재고 |
| **Adjustment Qty** | 조정 수량 (감소는 `-`로 표시) |
| **Qty After Adjustment** | Qty Before Adjustment + Adjustment Qty<br/>반려 건은 Qty Before Adjustment와 같습니다. |
| **Adjustment Reason** | 사유 코드 / 사유명 |
| **Confirm Date Time** · **Approved By** | 승인 또는 반려 처리 일시와 처리 계정 |

- 반려된 건은 목록에서 빨간색으로 표시됩니다.
- **Excel Export**로 현재 조건의 목록을 최대 3,000건까지 다운로드할 수 있습니다.

<div className="blockquote-gray">

> `Qty Before Adjustment` · `Qty After Adjustment`는 등록 시점 가용재고 기준의 참고 값이며, 승인 시점에 다시 계산되지 않습니다.<br/>
> 승인으로 실제 바뀐 실재고 수량은 Inventory Ledger에서 확인합니다. 👉 **[Inventory Ledger 바로가기](/docs/inventory/inventory-ledger)**

</div>

## 2. 조정 등록 — Single Registration

**Adjustment Registration** 버튼 → `Single Registration` 탭에서 3단계로 등록합니다.<br/>
한 번에 하나의 스토어 · 로케이션만 등록할 수 있습니다.

### Step 1. 스토어 / 로케이션 선택

<AnnotatedImage
  maxWidth="720px"
  src={require('./img/adjustment-us-02.png').default}
  alt="Step 1 — BP / Store / Location 선택 후 Next"
  boxes={[
    {x: 4.3, y: 59.6, w: 48.2, h: 6.9},
    {x: 91.7, y: 89.6, w: 5.6, h: 6.8},
  ]}
/>

1. `BP` → `Store` → `Location`을 차례로 선택합니다.
2. 하단에 선택한 BP · 스토어 · 로케이션이 표시되면 **Next**를 클릭합니다.

### Step 2. 조정할 제품 선택

<AnnotatedImage
  maxWidth="720px"
  src={require('./img/adjustment-us-03.png').default}
  alt="Step 2 — 제품 검색 후 조정할 제품 체크, Inventory Qty 확인"
  boxes={[
    {x: 4.1, y: 27.0, w: 91.8, h: 15.0},
    {x: 4.3, y: 73.4, w: 3.6, h: 11.0},
    {x: 83.7, y: 56.8, w: 12.0, h: 36.2},
  ]}
/>

1. 브랜드 · 카테고리 · 제품 코드/명으로 검색합니다.
2. 조정할 제품을 체크하고 **Next**를 클릭합니다.

- `Inventory Qty`는 선택한 로케이션의 현재 가용재고입니다.
- 재고가 없는 제품도 목록에 표시됩니다.<br/>
  다만 해당 로케이션에 재고 이력이 없는 제품은 증가(`+`) · 증감(`±`) 사유로만 등록할 수 있습니다.

### Step 3. 조정 사유 · 수량 입력 후 등록

<AnnotatedImage
  maxWidth="720px"
  src={require('./img/adjustment-us-04.png').default}
  alt="Step 3 — Adjustment Reason Code / Adjustment Qty 입력 후 Register"
  boxes={[
    {x: 39.2, y: 61.8, w: 28.5, h: 19.0},
    {x: 90.3, y: 91.7, w: 7.2, h: 5.8},
  ]}
/>

1. 제품별로 조정 정보를 입력합니다.<br/>
   표를 오른쪽으로 스크롤하면 `Billing Store / Location`, `Remarks` 입력 칸이 있습니다.
2. **Register**를 클릭합니다.
3. 등록이 완료되면 `Pending` 상태로 목록에 표시됩니다.

| 항목 | 필수 여부 | 설명 |
|---|:---:|---|
| **Adjustment Reason Code** | **필수** | 조정 사유 선택 |
| **Adjustment Qty** | **필수** | 조정 수량 (0 불가)<br/>입력 규칙은 아래 사유 유형별 표를 참고합니다. |
| **Accounting Code** | 선택 | 회계 코드 |
| **Billing Store / Location** | 선택 | 비용 귀속 스토어 / 로케이션<br/>둘 다 입력하거나 둘 다 비워야 하며, 조정 스토어와 같은 BP의 스토어만 선택할 수 있습니다. |
| **Remarks** | 선택 | 비고 (최대 200자) |

| 사유 유형 | 입력 방법 | 재고 반영 |
|---|---|---|
| **+** (증가) | 양수만 입력 | 입력한 수량만큼 증가 |
| **-** (감소) | <mark>**양수로 입력**</mark> | 입력한 수량만큼 차감 (`-`로 저장) |
| **±** (증감) | 증가는 양수, 감소는 `-`를 붙여 입력 | 입력한 부호대로 반영 |

- 사유 코드와 유형(`+` / `-` / `±`)은 **System Setting > Inventory > Inventory Reason Code**에서 관리합니다.
- 같은 스토어 · 로케이션 · 제품에 `Pending` 조정이 있으면 등록할 수 없습니다.<br/>
  `Pending adjustment already exists.` 메시지가 표시되면 기존 건을 먼저 승인 · 반려해 주세요.
- 재고 실사가 진행 중인 로케이션은 조정을 등록할 수 없습니다.

<div className="blockquote-warning">

> <mark>**감소 수량이 `Inventory Qty`보다 커도 등록 · 승인이 막히지 않습니다.**</mark><br/>
> 그대로 승인하면 실재고가 마이너스가 될 수 있으니, 등록 전에 `Inventory Qty`와 실물 수량을 꼭 확인해 주세요.

</div>

<div className="blockquote-gray">

> `ADJ123`(입고 부족분)과 `ADJ998`(PS 차감)은 시스템이 자동 조정에 쓰는 사유입니다.<br/>
> 드롭다운에서 선택이 막혀 있지 않으니, 수기 조정에서 선택하지 않도록 주의해 주세요. 👉 [6. 시스템 자동 조정](#6-시스템-자동-조정)

</div>

## 3. 조정 등록 — Bulk Registration

조정할 제품이 많으면 엑셀 파일로 일괄 등록합니다.<br/>
여러 스토어 · 로케이션을 한 파일에 함께 입력할 수 있습니다.

<AnnotatedImage
  maxWidth="720px"
  src={require('./img/adjustment-us-07.png').default}
  alt="Bulk Registration 탭 — Download Upload Template, 파일 업로드, Adjustment Registration"
  boxes={[
    {x: 86.0, y: 36.0, w: 11.6, h: 6.5},
    {x: 4.1, y: 47.7, w: 91.7, h: 25.3},
    {x: 41.9, y: 84.6, w: 16.2, h: 9.5},
  ]}
/>

1. **Download Upload Template**을 클릭해 템플릿을 내려받습니다.
2. 템플릿 양식에 맞춰 조정 내용을 작성합니다.
3. 작성한 파일(.xlsx / .xls, 최대 5MB)을 끌어다 놓거나 클릭해 선택합니다.
4. **Adjustment Registration**을 클릭합니다.
5. 등록이 완료되면 업로드한 제품이 `Pending` 상태로 목록에 표시됩니다.

| 컬럼 | 필수 여부 | 입력 내용 |
|---|:---:|---|
| **Store Code** | **필수** | 조정할 스토어 코드 (예: `US1001`) |
| **Location Code** | **필수** | 조정할 로케이션 코드 (예: `1000`) |
| **Product Code** | **필수** | 조정할 제품 코드 |
| **Adjustment Qty** | **필수** | 조정 수량<br/>사유 유형별 입력 규칙은 Single Registration과 같습니다. |
| **Adjustment Reason** | **필수** | 조정 사유 코드 (예: `ADJ001`) |
| **Account Code** | 선택 | 회계 코드 |
| **Billing Location (Store Code)** | 선택 | 비용 귀속 스토어 코드 |
| **Billing Location (Location Code)** | 선택 | 비용 귀속 로케이션 코드 |
| **Remarks** | 선택 | 비고 (최대 200자) |

- 계정에 권한이 있는 스토어만 입력할 수 있습니다.
- 같은 스토어 · 로케이션 · 제품을 여러 행으로 나눠 입력할 수 없습니다.<br/>
  한 행으로 합쳐서 입력해 주세요.
- Billing Location은 Store Code와 Location Code를 함께 입력해야 하며, 조정 스토어와 같은 BP의 스토어만 입력할 수 있습니다.

<div className="blockquote-warning">

> <mark>**한 행이라도 오류가 있으면 파일 전체가 등록되지 않습니다.**</mark><br/>
> 오류 목록에서 해당 행을 확인해 수정한 뒤 다시 업로드해 주세요.

</div>

| 오류 메시지 | 확인할 내용 |
|---|---|
| `[Error] Please check the master information again.` | 스토어 · 로케이션 · 제품 · 사유 · 회계 코드가 마스터에 없음 |
| `[Error] Please check the registered data again.` | 필수값 누락, 사유 유형과 수량 부호 불일치, 권한 없는 스토어, 재고 이력이 없는 제품의 감소 조정, Billing Location 오류, Remarks 200자 초과 |
| `[Error] Duplicate data exists.` | 같은 스토어 · 로케이션 · 제품을 여러 행에 입력 |
| `The upload format is invalid.` | 다운로드한 템플릿과 양식이 다름 |

- 파일에 포함된 제품 중 `Pending` 조정이 이미 있거나, 재고 실사 중인 로케이션이 있으면 업로드할 수 없습니다.

## 4. 조정 승인 / 반려

**Approval** 권한이 있는 계정만 처리할 수 있으며, `Pending` 상태의 건만 처리 가능합니다.

### 목록에서 일괄 처리

<AnnotatedImage
  src={require('./img/adjustment-us-05.png').default}
  alt="목록에서 Pending 건 체크 후 하단 바에서 Rejected / Confirm"
  boxes={[
    {x: 2.0, y: 34.5, w: 2.4, h: 6.0},
    {x: 19.0, y: 34.5, w: 5.0, h: 6.0},
    {x: 35.1, y: 80.4, w: 26.2, h: 10.3},
  ]}
/>

1. `Pending` 건의 체크박스를 선택합니다.<br/>
   `Confirmed` · `Rejected` 건은 체크할 수 없습니다.
2. 하단 바에서 **Confirm** 또는 **Rejected**를 클릭합니다.

- 일괄 처리는 등록된 수량 · 사유 그대로 처리합니다.
- 선택한 건 중 하나라도 처리할 수 없으면(이미 처리됨, 재고 실사 중 등) 전체가 처리되지 않습니다.

### 상세에서 개별 처리

<AnnotatedImage
  maxWidth="720px"
  src={require('./img/adjustment-us-06.png').default}
  alt="Inventory Adjustment Detail — Adjustment Qty / Adjustment Reason 확인 후 Confirm 또는 Rejected / Canceled"
  boxes={[
    {x: 4.5, y: 43.0, w: 75.0, h: 6.0},
    {x: 15.7, y: 52.3, w: 24.4, h: 4.8},
    {x: 69.4, y: 93.3, w: 28.5, h: 4.6},
  ]}
/>

1. 목록의 `Product Info` 링크를 클릭해 `Inventory Adjustment Detail`을 엽니다.
2. 필요하면 `Adjustment Qty`, `Adjustment Reason`, `Remarks`, `Accounting Code`, `Billing Location`을 수정합니다.<br/>
   감소 사유는 부호와 관계없이 차감으로 처리됩니다.
3. **Confirm**(승인) 또는 **Rejected / Canceled**(반려)를 클릭합니다.

- 수정한 내용은 처리 버튼을 누를 때 함께 저장됩니다.<br/>
  `Pending` 상태로 수정만 저장하는 기능은 없습니다.
- `Confirmed` · `Rejected` 건은 상세에서 수정 · 처리할 수 없습니다.

<div className="blockquote-warning">

> <mark className="mark-red">**승인 · 반려한 조정은 되돌릴 수 없습니다.**</mark><br/>
> 등록자가 직접 취소하는 버튼은 없으므로, 잘못 등록한 건은 승인 권한 계정에 **Rejected / Canceled** 처리를 요청해 주세요.<br/>
> 이미 승인된 조정은 반대 방향 조정을 새로 등록해 맞춥니다.

</div>

## 5. 상태별 재고 반영

| 시점 | 상태 | 실재고 (On-hand) | 조정 대기 · 가용재고 | 연동 |
|---|---|---|---|---|
| **등록** | `Pending` | 변동 없음 | 감소 수량만 조정 대기(`Adjustment Pending Qty`)로 잡혀 가용재고가 줄어듭니다.<br/>증가 수량은 변동 없습니다. | 없음 |
| **승인** | `Confirmed` | <mark>**조정 수량만큼 증감**</mark> | 등록 때 잡은 조정 대기가 해제됩니다. | 온라인 스토어의 `1000`(SALES) 로케이션이면 OMS로 변동 재고를 전송합니다. |
| **반려** | `Rejected` | 변동 없음 | 등록 때 잡은 조정 대기가 해제됩니다. | 없음 |

- 조정 대기 수량은 **Inventory List**의 `Adjustment Pending Qty`에서 확인할 수 있습니다. 👉 **[Inventory List 바로가기](/docs/inventory/inventory-list)**
- 승인된 조정은 Inventory Ledger에 조정 이력으로 남습니다.
- 재고 실사가 진행 중인 로케이션은 승인 · 반려도 할 수 없습니다.<br/>
  실사가 끝난 뒤 처리해 주세요.

## 6. 시스템 자동 조정

아래 조정은 시스템이 만들며, 승인 대기 없이 바로 `Confirmed` 상태로 생성됩니다.

| 구분 | 생성 시점 | 사유 | 목록 탭 |
|---|---|---|---|
| **실사 조정** | 재고 실사 확정 시 차이 수량만큼 생성 | `STK` 사유 | Stocktaking Adjustment |
| **입고 부족분 조정** | C2C 입고를 예정 수량보다 적게 확정할 때 부족 수량만큼 차감 | `ADJ123` | Standard Adjustment |
| **PS 부품 차감** | PS 시스템에서 수리 부품 · 파손 · 분실 차감 요청이 들어올 때 PS Office(`US1016`) `1110` 로케이션에서 차감 | `ADJ998` | Standard Adjustment |

- PS 부품 차감은 BO 반영 후 NetSuite Inventory Adjustment로 자동 전송됩니다.<br/>
  US에서 NetSuite로 전송되는 조정은 이 건뿐입니다.

👉 **[Stocktaking 바로가기](/docs/inventory/stocktaking)** · 👉 **[Inbound Confirm 바로가기](/docs/inventory/inbound/inbound-confirm)**

<div className="qna-section">

## ❓ FAQ

> **Q. Adjustment Registration 버튼이 보이지 않아요.**
>
> A. 계정에 Inventory Adjustment 메뉴의 등록(Write) 권한이 없는 경우입니다.<br/>
> 관리자에게 권한을 요청해 주세요.

> **Q. 목록에 체크박스나 Confirm 버튼이 없어요.**
>
> A. 승인(Approval) 권한이 없는 계정입니다.<br/>
> 승인 권한 계정에 처리를 요청해 주세요.

> **Q. 조정을 등록했는데 재고가 그대로예요.**
>
> A. 조정은 승인(`Confirmed`)되어야 실재고에 반영됩니다.<br/>
> 감소 조정은 등록 즉시 가용재고에서만 먼저 빠집니다.

> **Q. 조정이 NetSuite 재고에도 반영되나요?**
>
> A. 아니요.<br/>
> US는 BO에서 등록한 조정을 NetSuite로 전송하지 않습니다.

> **Q. 재고 실사 중인 로케이션도 조정할 수 있나요?**
>
> A. 아니요.<br/>
> 실사가 진행 중인 로케이션은 조정 등록 · 승인 · 반려가 모두 제한됩니다.<br/>
> 실사 완료 후 진행해 주세요.

</div>

## 📋 수정 이력

| 수정일자 | 내용 | 수정자 |
|---|---|---|
| 2026-04-21 | 최초 작성 | Wooju(Landa) |
| 2026-12-11 | US 조정 매뉴얼 작성 (등록 · 승인 · 재고 반영, 코드 기준) | Wooju(Landa) |
