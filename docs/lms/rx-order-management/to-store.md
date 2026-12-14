---
sidebar_label: To Store (B2B 매장 배송)
sidebar_position: 2
author: Wooju(Landa)
created: "2026-04-27"
updated: "2026-12-11"
countries: [us]
---

import AnnotatedImage from '@site/src/components/AnnotatedImage';

# 📍 To Store (B2B 매장 배송)

> RX Work Management는 승인(Confirm)된 RX 주문을 받아 <mark>**작업자의 작업 상태를 관리**</mark>하고, **고객 출고까지 처리**하는 메뉴입니다.<br/>
> 배송 방법에 따라 **To Customer**(고객 배송) · **To Store**(스토어 배송) 탭으로 나뉘며, 탭에 따라 기능과 프로세스가 일부 다릅니다.<br/>
> 이 문서는 **To Store** 탭을 안내합니다.
>
> 경로 : <span className="path-badge">BO > RX Work Management > To Store</span>

| 탭 | 배송 흐름 | 대상 | 출고 처리 |
|---|---|---|---|
| **To Customer** | Lab → 고객 | 온라인 주문, 오프라인 주문(고객이 배송 선택 시) | 라벨 등록(TMS) → 배송사 픽업 |
| **To Store** | Lab → 스토어 → 고객 | 오프라인 주문 | 출고 등록(Outbound) → 스토어 입고 후 인도 |

## 1. 작업 상태 관리

승인 직후 최초 작업 상태는 `Pending`(작업 대기)이며, 아래 항목을 설정 · 수정할 수 있습니다.

### 설정 가능 항목

| 항목 | 설명 |
|---|---|
| **Worker** | 작업자 권한 그룹 내 계정 중 담당자를 선택합니다 |
| **Work Status** | `Pending` · `Inbound Inspection` · `In Progress` · `Re Do` · `Outbound Inspection` : 자유롭게 변경 가능 |
| | `Completed` : 출고 등록 시 **자동 전환** (스토어로 출고 진행) |
| | `Finalized` : 스토어에서 고객 인도(Fulfillment) 시 **자동 전환** (최종 종결 상태) |
| **Work Type** | 인하우스(Inhouse) / 아웃소싱(Outsource) 구분 |
| **Processing Period** | 예상 소요 시간 그룹 설정 |
| **Work ETA** | 컨펌 일자 + Processing Period 기준으로 자동 계산되며, 이후 수정 가능 |

<AnnotatedImage
  maxWidth="360px"
  src={require('./img/to-customer-us-02.png').default}
  alt="상세 화면 Work Status Management"
  boxes={[
    {x: 6, y: 26.5, w: 88, h: 13},
  ]}
/>

---

## 2. B2B 작업 프로세스

To Store는 고객 배송 라벨을 등록하지 않고, <mark>**출고 등록 → 출고 라벨 출력**</mark> 순서로 스토어에 보냅니다.

| Step | 내용 |
|:---:|---|
| **1** | **작업 지시서 출력** — 리스트에서 일괄 또는 상세에서 단건으로 출력합니다 |
| **2** | **작업 진행** — 작업 지시서와 실물을 트레이에 맞게 정리한 후 작업합니다 (Inhouse / Outsource) |
| **3** | **상태 업데이트** — 작업 상황에 따라 Work Status를 변경합니다 |
| **4** | **출고 등록** — `Outbound Inspection` 상태의 주문에 대해 **Outbound Registration**을 실행합니다 (리스트 일괄 / 상세 단건) |
| | 같은 스토어로 가는 주문끼리 <mark>**하나의 출고(TO)**</mark>로 묶여 생성됩니다 |
| | IE 제품이 포함된 주문은 출고 등록 전 <mark>**IE Serial 등록이 필수**</mark>입니다 |
| **5** | **상태 자동 전환** — 출고 등록이 완료되면 `Outbound Inspection` → `Completed`로 자동 전환됩니다 |
| **6** | **출고 라벨 출력** — <span className="path-badge">Inventory > Outbound Order List</span> 출고 상세에서 **Outbound Label Print**로 출력합니다 |

**IE 시리얼 등록** — IE 제품이 포함된 주문은 출고 등록 전에 상세 화면에서 시리얼을 등록합니다.

1. Work Status를 `Outbound Inspection`으로 변경하면 **Order Info** 상품표의 **IE Serial** 칸이 입력 가능 상태가 됩니다.
2. IE 제품 **수량만큼** 시리얼을 스캔 또는 입력한 뒤 **Save**를 클릭합니다.
3. 저장 시 SPM에서 판매 가능한 시리얼인지 확인하며, 확인된 시리얼은 `✓ Verified`로 표시됩니다.
4. 모든 IE 제품의 시리얼이 저장된 후 **Outbound Registration**을 실행합니다. 시리얼이 빠져 있으면 출고 등록이 되지 않습니다.

<AnnotatedImage
  maxWidth="720px"
  src={require('./img/to-customer-us-05.png').default}
  alt="Order Info — IE Serial 저장 완료(Verified)"
  boxes={[
    {x: 61.5, y: 63.5, w: 14.5, h: 11.5},
  ]}
/>

:::caution IE 시리얼 등록 시 참고
- 시리얼은 **영문 · 숫자만, 최대 50자**까지 입력되며, 같은 시리얼을 중복 입력할 수 없습니다.
- Shopify 판매 시 입력된 시리얼이 **미리 채워져** 있습니다. 실물과 다르면 수정 후 저장합니다.
- SPM에 없거나 이미 사용된 시리얼은 저장되지 않습니다.
- **출고 등록 이후에는 시리얼을 수정할 수 없습니다.**
:::

**출고 라벨 출력** — 출고 등록 후 라벨은 RX Work Management가 아닌 **Outbound Order List**에서 출력합니다.

1. <span className="path-badge">Inventory > Outbound Order List</span>에서 `Outbound Tag`를 `RX`로 검색합니다.
2. 해당 출고 건을 클릭해 출고 상세로 이동합니다. 묶인 주문은 **Order List**에서 확인할 수 있습니다.
3. 상세 하단 **Outbound Label Print**를 클릭하면 라벨 미리보기가 열리며, 여기서 출력합니다.

👉 **[Outbound Order List 바로가기](../../inventory/outbound-order-list.md)**

---

## 3. 스토어 입고 및 고객 인도

출고가 완료된 이후, 스토어에서 진행하는 후속 프로세스입니다.

| Step | 내용 | 경로 |
|:---:|---|---|
| **7** | 스토어에 제품이 도착하면 재고를 확인하고 **입고 확정** 처리를 합니다 | <span className="path-badge">Inventory > Inbound</span> |
| **8** | 입고가 완료된 주문에 대해 고객에게 **입고 완료 및 방문 요청 메일**을 발송합니다 | <span className="path-badge">POS > RX Operation</span> |
| **9** | 고객이 방문하여 제품을 수령하면 **Shopify Order Fulfillment** 처리를 완료합니다 | |
| | Fulfillment 완료 시점에 작업 상태가 `Finalized`로 자동 전환됩니다 | |
| | 단, BO 작업이 `Completed` 전이거나 취소 · 반품이 걸려 있는 주문은 Shopify POS 인도 처리를 BO에 반영하지 않습니다 | |

---

## 4. 취소 · 반품

작업 중 취소와 반품은 To Customer · To Store 공통 내용으로, 별도 문서에서 안내합니다. 👉 **[RX 취소 · 반품 바로가기](./rx-cancel-refund.md)**

---

## 📋 수정 이력

| 수정일자 | 내용 | 수정자 |
|---|---|---|
| 2026-04-27 | 최초 작성 | Wooju(Landa) |
| 2026-12-10 | 작업 취소 예외 기준 및 출고 · 고객 인도 조건 · IE 시리얼 등록 절차 추가 | Wooju(Landa) |
| 2026-12-11 | 취소 · 반품 별도 문서 분리, 작업 상태 관리 · 출고 라벨 출력 절차 추가 | Wooju(Landa) |
