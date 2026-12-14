---
sidebar_label: RX Cancel · Refund (RX 취소 · 반품)
sidebar_position: 3
author: Wooju(Landa)
created: "2026-12-11"
updated: "2026-12-11"
countries: [us]
---

import AnnotatedImage from '@site/src/components/AnnotatedImage';

# 📍 RX Cancel · Refund (RX 취소 · 반품)

> RX Work Management에서 작업 중인 주문을 취소하거나, 출고 완료된 주문을 반품하는 방법을 안내합니다.<br/>
> 다만, 운영 정책상 <mark>**RX 주문 취소 · 반품은 불가**</mark>하며, 작업자의 예외 케이스에서만 사용됩니다.
>
> 경로 : <span className="path-badge">BO > RX Work Management > 상세</span>

## 1. 작업 중 취소

작업 중 취소는 Lab 작업이 끝나기 전, 즉 **고객 출고(라벨 발급 · 출고 등록) 전**에 RX 주문을 취소하는 것입니다.

### 취소 가능 시점

Work Status가 `Pending` · `Inbound Inspection` · `In Progress` · `Outbound Inspection`인 주문만 취소할 수 있습니다.<br/>
단, 이 상태라도 재고가 이동 중인 경우, 즉 **입고 처리까지 완료되지 않은 출고가 있는 경우**에는 취소가 불가합니다.

| 구분 | To Customer | To Store |
|---|---|---|
| **취소 불가 구간** | Store → Lab 출고 진행 중 ~ Lab 입고 전 | Store → Lab 출고 진행 중 ~ Lab 입고 전 |
| | 고객 배송 송장(라벨) 발급 완료 이후 | Lab → Store 출고 진행 중 ~ 스토어 입고 전 |
| **재고 원복 위치** | Lab 입고 후 취소 : Lab 재고 | Lab 입고 후 취소 : Lab 재고 |
| | | 스토어 입고 확정 후 취소 : 스토어 재고 |

<div className="blockquote-warning">

> **송장(라벨) 발급 이후 꼭 취소가 필요하면 IT에 요청합니다.**<br/>
> IT에서 등록한 라벨 취소와 작업 상태 원복을 함께 처리합니다.

</div>

<div className="blockquote-gray">

> 출고 처리가 진행되지 않은 오프라인 주문을 Shopify에서 취소 · 환불할 경우, BO에서도 **취소 처리로 반영**됩니다.

</div>

### 취소 방법

1. 작업 상세 화면 우측 하단(Detail History 아래)의 **Cancel Work** 버튼을 클릭합니다.<br/>
   취소 가능 시점의 주문에만 버튼이 노출됩니다.
2. **Cancel** 팝업에서 취소 사유(`Cancel Reason`)를 선택합니다.<br/>
   사유에 따라 세부 사유(`Sub Reason`) 선택이 필요하며, 필수 항목을 모두 선택해야 버튼이 활성화됩니다.
3. 팝업 하단 **Cancel** 버튼을 클릭하면 취소가 완료되고, 주문에 `CANCELED` 상태가 표시됩니다.

<AnnotatedImage
  maxWidth="420px"
  src={require('./img/to-customer-us-06.png').default}
  alt="Cancel 팝업 — 취소 사유 선택"
  boxes={[
    {x: 4.4, y: 37.5, w: 91.3, h: 33},
  ]}
/>

## 2. 반품

반품은 고객에게 출고가 완료된 주문을 CS 요청에 따라 환불 처리하는 것입니다.

<div className="blockquote-warning">

> **RX 반품은 반드시 BO : LMS 작업 상세의 Refund에서 시작해야 합니다.**<br/>
> BO에서 반품을 처리해야 OMS(온라인) · Shopify(오프라인) 등 각 플랫폼으로 환불 처리가 전송됩니다.

</div>

### 반품 가능 시점

Work Status가 `Finalized`(고객 배송 출고 완료)로 종결된 주문만 반품할 수 있습니다.<br/>
반품 시 채널에 따라 아래와 같이 처리됩니다.

| 채널 | 처리 방식 |
|---|---|
| **Online** | OMS로 환불 요청 전송 |
| **Offline** | Shopify로 환불 요청 전송 + Lab 재고 입고 처리 |

### 반품 방법

1. 작업 상세 화면 우측 하단의 **Refund** 버튼을 클릭합니다.<br/>
   `Finalized` 상태의 주문에만 버튼이 노출됩니다.
2. **Refund** 팝업에서 반품 사유(`Refund Reason`)와 필요 시 세부 사유(`Sub Reason`)를 선택합니다.
3. IE 제품이 포함된 주문은 팝업에 <mark>**출고 시 저장된 시리얼**</mark>이 표시되며, 해당 시리얼로 반품됩니다.
4. 팝업 하단 **Refund** 버튼을 클릭하면 반품이 완료됩니다.

<AnnotatedImage
  maxWidth="420px"
  src={require('./img/to-customer-us-07.png').default}
  alt="Refund 팝업 — 반품 사유 · IE 시리얼"
  boxes={[
    {x: 3.8, y: 29.5, w: 92.4, h: 25.6},
    {x: 3.8, y: 59.5, w: 92.4, h: 21},
  ]}
/>

## 📋 수정 이력

| 수정일자 | 내용 | 수정자 |
|---|---|---|
| 2026-12-11 | 최초 작성 (To Customer · To Store 예외 처리 통합) | Wooju(Landa) |
