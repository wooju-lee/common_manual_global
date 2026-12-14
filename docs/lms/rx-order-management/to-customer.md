---
sidebar_label: To Customer (B2C 고객 배송)
sidebar_position: 1
author: Wooju(Landa)
created: "2026-04-27"
updated: "2026-12-11"
countries: [us]
---

import AnnotatedImage from '@site/src/components/AnnotatedImage';

# 📍 To Customer (B2C 고객 배송)

> RX Work Management는 승인(Confirm)된 RX 주문을 받아 <mark>**작업자의 작업 상태를 관리**</mark>하고, **고객 출고까지 처리**하는 메뉴입니다.<br/>
> 배송 방법에 따라 **To Customer**(고객 배송) · **To Store**(스토어 배송) 탭으로 나뉘며, 탭에 따라 기능과 프로세스가 일부 다릅니다.<br/>
> 이 문서는 **To Customer** 탭을 안내합니다.
>
> 경로 : <span className="path-badge">BO > RX Work Management > To Customer</span>

| 탭 | 배송 흐름 | 대상 | 출고 처리 |
|---|---|---|---|
| **To Customer** | Lab → 고객 | 온라인 주문, 오프라인 주문(고객이 배송 선택 시) | 라벨 등록(TMS) → 배송사 픽업 |
| **To Store** | Lab → 스토어 → 고객 | 오프라인 주문 | 출고 등록(Outbound) → 스토어 입고 후 인도 |

<AnnotatedImage
  maxWidth="720px"
  src={require('./img/to-customer-us-01.png').default}
  alt="RX Work Management 목록 — To Customer 탭"
  boxes={[
    {x: 0.8, y: 0.6, w: 15, h: 4.8},
    {x: 55.5, y: 8.2, w: 34.8, h: 4.3},
  ]}
/>

## 1. 작업 상태 관리

승인 직후 최초 작업 상태는 `Pending`(작업 대기)이며, 아래 항목을 설정 · 수정할 수 있습니다.

### 설정 가능 항목

| 항목 | 설명 |
|---|---|
| **Worker** | 작업자 권한 그룹 내 계정 중 담당자를 선택합니다 |
| **Work Status** | `Pending` · `Inbound Inspection` · `In Progress` · `Re Do` · `Outbound Inspection` : 자유롭게 변경 가능 |
| | `Completed` : 라벨 수신 시 **자동 전환** (송장 출력 가능 상태) |
| | `Finalized` : 배송 완료 시 **자동 전환** (최종 종결 상태) |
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

## 2. B2C 작업 프로세스

| Step | 내용 |
|:---:|---|
| **1** | **작업 지시서 출력** — 리스트에서 일괄 또는 상세에서 단건으로 출력합니다 |
| **2** | **작업 진행** — 작업 지시서와 실물을 트레이에 맞게 정리한 후 작업합니다 (Inhouse / Outsource) |
| **3** | **상태 업데이트** — 작업 상황에 따라 Work Status를 변경합니다 |
| **4** | **라벨 등록** — `Outbound Inspection` 상태의 주문에 대해 **Label Registration**을 실행합니다 |
| | 등록 시 배송사(`Carrier`)와 서비스 타입(`Service Type`)을 선택할 수 있습니다 |
| | IE 제품이 포함된 주문은 라벨 등록 전 <mark>**IE Serial 등록이 필수**</mark>입니다 |
| | BO ↔ TMS(Shipstation) 연동을 통해 배송 라벨이 생성 · 수신됩니다 |
| **5** | **라벨 수신** — 라벨이 수신되면 `Outbound Inspection` → `Completed`로 자동 전환됩니다 |
| **6** | **라벨 출력** — `Completed` 상태에서 라벨을 일괄 출력합니다 |
| **7** | **배송 완료** — 배송사가 픽업 후 출고를 완료하면 `Finalized`로 자동 전환됩니다 |

**Print Picking List**를 클릭하면 작업 지시서 미리보기 팝업이 열리며, 팝업 하단 버튼으로 출력합니다.

<AnnotatedImage
  maxWidth="720px"
  src={require('./img/to-customer-us-03.png').default}
  alt="Picking List Preview"
  boxes={[
    {x: 82.6, y: 92.4, w: 16.2, h: 6.6},
  ]}
/>

**IE 시리얼 등록** — IE 제품이 포함된 주문은 라벨 등록 전에 상세 화면에서 시리얼을 등록합니다.

1. Work Status를 `Outbound Inspection`으로 변경하면 **Order Info** 상품표의 **IE Serial** 칸이 입력 가능 상태가 됩니다.
2. IE 제품 **수량만큼** 시리얼을 스캔 또는 입력한 뒤 **Save**를 클릭합니다.
3. 저장 시 SPM에서 판매 가능한 시리얼인지 확인하며, 확인된 시리얼은 `✓ Verified`로 표시됩니다.
4. 모든 IE 제품의 시리얼이 저장되어야 **Label Registration** 버튼이 활성화됩니다.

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
- 오프라인 주문은 Shopify 판매 시 입력된 시리얼이 **미리 채워져** 있습니다. 실물과 다르면 수정 후 저장합니다.
- SPM에 없거나 이미 사용된 시리얼은 저장되지 않습니다.
- **라벨 등록 이후에는 시리얼을 수정할 수 없습니다.**
:::

**Label Registration** 팝업에서 `Carrier` · `Service Type`을 선택한 뒤 **Confirm**하면 TMS로 라벨 등록이 요청됩니다.

<AnnotatedImage
  maxWidth="420px"
  src={require('./img/to-customer-us-04.png').default}
  alt="Label Registration 팝업 — Carrier · Service Type"
  boxes={[
    {x: 4, y: 20.5, w: 92, h: 43},
  ]}
/>

`Completed` 상태에서는 상세 화면 상단 **Label Print**로 라벨을 출력합니다.<br/>
등록된 배송사 · 서비스 타입은 우측 **Delivery Tracking > Outbound List**에서 확인할 수 있습니다.

<AnnotatedImage
  maxWidth="720px"
  src={require('./img/to-customer-us-05.png').default}
  alt="Completed 상태 상세 — Label Print / Outbound List"
  boxes={[
    {x: 93.4, y: 7, w: 6.5, h: 6.6},
    {x: 78.5, y: 80.8, w: 20.6, h: 16.8},
  ]}
/>

:::caution 라벨 등록 시 참고
일괄 라벨 등록은 **최대 30건**까지 처리 가능하며, 라벨 수신까지 **최대 약 5분**이 소요될 수 있습니다.
:::

:::info 배송 타입 변경
B2C 유형은 온라인 · 오프라인 주문 모두 해당될 수 있습니다.
- **온라인 주문** : 배송 타입 변경 불가
- **오프라인 주문** : 출고 라벨 등록 전까지 배송 타입 변경 가능
:::

---

## 3. 취소 · 반품

작업 중 취소와 반품은 To Customer · To Store 공통 내용으로, 별도 문서에서 안내합니다. 👉 **[RX 취소 · 반품 바로가기](./rx-cancel-refund.md)**

---

## 📋 수정 이력

| 수정일자 | 내용 | 수정자 |
|---|---|---|
| 2026-04-27 | 최초 작성 | Wooju(Landa) |
| 2026-12-10 | 작업 취소 · 반품 예외 기준 및 라벨 등록 · IE 시리얼 등록 절차 추가 | Wooju(Landa) |
| 2026-12-11 | 취소 · 반품 내용 별도 문서로 분리 | Wooju(Landa) |
