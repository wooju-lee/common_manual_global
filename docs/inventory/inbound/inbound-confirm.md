---
sidebar_label: Inbound Confirm (입고 확정)
sidebar_position: 3
author: Wooju(Landa)
created: "2026-12-11"
countries: [us]
---

import AnnotatedImage from '@site/src/components/AnnotatedImage';

# 📍 Inbound Confirm (입고 확정)

> 실물 입고를 확인한 뒤 입고 예정 건을 확정해 재고에 반영하는 방법을 안내합니다.<br/>
> 입고 유형에 따라 수량 입력 가능 여부와 자동 확정 여부가 다릅니다.
>
> 경로 : <span className="path-badge">IIC BO > Inventory > Inbound List</span>

<div className="blockquote-mint">

> <mark>**입고를 확정하면 입고 로케이션의 실재고(On-hand)가 늘어나고, NetSuite로 입고 결과가 자동 전송됩니다.**</mark><br/>
> C2C(SAP)는 Item Receipt, S2S · L2S · S2L은 TO 입고(Receipt)로 전송되며, C2C 수기 입고(MANUAL)는 전송하지 않습니다.

</div>

## 👉 유형별 확정 방식

| 입고 유형 | 확정 주체 | 확정 수량 | 확정 방법 |
|---|---|---|---|
| **C2C · SAP** (스토어 입고) | 👤 입고 스토어 | 실입고 수량 입력 가능 (예정 수량 이하) | [1. 입고 상세에서 확정](#1-입고-상세에서-확정) · [2. 목록에서 일괄 확정](#2-목록에서-일괄-확정) |
| **C2C · SAP** (WMS 창고 입고) | ⚙️ 자동 | 입고 예정 수량 | [3. 자동 확정](#3-자동-확정) |
| **C2C · MANUAL** | 👤 입고 스토어 | 실입고 수량 입력 가능 (예정 수량 이하) | [1](#1-입고-상세에서-확정) · [2](#2-목록에서-일괄-확정) |
| **S2S** · **L2S** | 👤 입고 스토어 | <mark>**출고 수량 그대로 (수정 불가)**</mark> | [1](#1-입고-상세에서-확정) · [2](#2-목록에서-일괄-확정) |
| **S2L** | ⚙️ 자동 | 출고 수량 | [3. 자동 확정](#3-자동-확정) |

- 입고 확정은 Inbound List 메뉴의 **승인(Approval) 권한**이 있고, 입고 스토어를 담당하는 계정만 할 수 있습니다.

<div className="blockquote-warning">

> <mark className="mark-red">**입고 확정은 취소할 수 없습니다.**</mark><br/>
> 실물 수량을 확인한 뒤 확정해 주세요.

</div>

## 1. 입고 상세에서 확정

<AnnotatedImage
  src={require('./img/inbound-detail-01.png').default}
  alt="Inbound Detail — Order No. 확인 · Actual Inbound Qty 입력 · Inbound Confirmed"
  boxes={[
    {x: 66.3, y: 36.6, w: 32.6, h: 5.2},
    {x: 53.4, y: 66.8, w: 9.4, h: 20.6},
    {x: 84.1, y: 61.3, w: 7.4, h: 4.4},
  ]}
/>

1. **Inbound List**에서 `Pending Inbound` 상태의 입고 건을 클릭해 상세 화면으로 이동합니다.
2. 제품별 `Expected Inbound Qty`(입고 예정 수량)와 실물 수량을 비교합니다.
3. C2C 입고는 실물이 적으면 `Actual Inbound Qty`(실입고 수량)에 실제 수량을 입력합니다.<br/>
   기본값은 입고 예정 수량이며, 0부터 예정 수량까지 입력할 수 있습니다.
4. **Inbound Confirmed** → **Confirm**을 클릭합니다.
5. 상태가 `Inbound Confirmed`로 바뀌고, 입고 로케이션의 재고가 늘어납니다.

- C2C 입고에서 예정 수량보다 적게 확정하면, <mark>**차이 수량은 재고 조정(Inbound Adjustment)으로 자동 기록**</mark>됩니다. 👉 **[Inventory Ledger 바로가기](/docs/inventory/inventory-ledger)**
- S2S · L2S 입고는 `Actual Inbound Qty`를 수정할 수 없고, 출고 수량 그대로 확정됩니다.

<div className="blockquote-warning">

> <mark>**C2C(SAP) 입고는 Order No.(NetSuite PO 번호)가 표시된 뒤에 확정해 주세요.**</mark><br/>
> Order No.가 비어 있는 상태로 확정하면 NetSuite Item Receipt가 생성되지 않습니다.<br/>
> Order No.가 계속 비어 있으면 IT에 문의해 주세요.

</div>

## 2. 목록에서 일괄 확정

여러 건을 한 번에 확정할 때는 목록에서 체크박스로 선택한 뒤, 하단 **Inbound Confirmed** → **Confirm**을 클릭합니다.

<AnnotatedImage
  src={require('./img/inbound-list-02.png').default}
  alt="Inbound List — 체크 후 하단 Inbound Confirmed로 일괄 확정"
  boxes={[
    {x: 15.5, y: 75.1, w: 82.7, h: 4.6},
    {x: 55.9, y: 95.3, w: 7.9, h: 2.6},
  ]}
/>

- 체크박스는 `Pending Inbound` 상태의 입고 건에만 표시됩니다.
- 일괄 확정은 <mark>**모든 제품을 입고 예정 수량 그대로**</mark> 확정합니다.<br/>
  C2C 입고에서 실물 수량이 다르면 입고 상세에서 수량을 입력해 확정해 주세요.
- 일부 건이 실패하면 실패한 건과 성공한 건의 I/V No.가 안내됩니다.<br/>
  실패한 건만 다시 확정합니다.

## 3. 자동 확정

아래 입고는 연동 결과에 따라 자동으로 확정되므로, 스토어 · 본사에서 확정하지 않습니다.<br/>
목록에서 `Inbound Confirmed` 상태와 확정 수량만 확인합니다.

| 입고 유형 | 자동 확정 시점 | 확정 수량 |
|---|---|---|
| **C2C · SAP** (WMS 창고 입고) | WMS(LXP)에서 입고 완료(`Completed`) 수신 시 | 입고 예정 수량 |
| **S2L** | WMS(LXP) 창고 입고로 출고가 완료될 때, 입고 건 생성과 동시에 확정 | 출고 수량 |

<div className="blockquote-gray">

> WMS(LXP)의 입고 완료로 자동 확정할 때는 <mark>**입고 예정 수량으로 확정**</mark>되며, 차이 수량은 자동으로 조정되지 않습니다.<br/>
> 창고 실입고 수량이 다르면 본사(물류) 담당자에게 문의해 주세요.

</div>

## 4. 확정 후 연결 처리

| 입고 | 확정 후 처리 |
|---|---|
| **L2S** · 프리오더 스토어 픽업 주문 | 주문이 <mark>**스토어 도착**</mark> 상태로 바뀝니다. |
| **S2S** · RX To Store 주문 (Lab → 스토어) | 확정해야 고객 인도를 진행할 수 있습니다. 👉 **[To Store 바로가기](/docs/lms/rx-order-management/to-store)** |

<div className="qna-section">

## ❓ FAQ

> **Q. 실물이 입고 예정 수량보다 적게 들어왔어요.**
>
> A. C2C 입고는 입고 상세에서 `Actual Inbound Qty`에 실제 수량을 입력해 확정합니다.<br/>
> 차이는 재고 조정으로 자동 기록됩니다.<br/>
> S2S · L2S 입고는 수량을 수정할 수 없습니다.<br/>
> 출고 측(S2S는 출고 스토어, L2S는 본사 물류)과 먼저 확인한 뒤 확정하고, 차이는 재고 조정으로 맞춥니다. 👉 **[Adjustment 바로가기](/docs/inventory/adjustment)**

> **Q. 실물이 입고 예정 수량보다 많이 들어왔어요.**
>
> A. 입고 예정 수량을 초과해 확정할 수 없습니다.<br/>
> 예정 수량으로 확정한 뒤, 초과 수량은 본사와 확인해 수기 입고로 등록합니다. 👉 **[Inbound Registration 바로가기](/docs/inventory/inbound/c2c-manual-inbound)**

> **Q. 확정한 입고를 취소할 수 있나요?**
>
> A. 아니요. 확정한 입고는 취소할 수 없습니다.<br/>
> 수량을 잘못 확정했다면 재고 조정으로 맞춥니다.

</div>

## 📋 수정 이력

| 수정일자 | 내용 | 수정자 |
|---|---|---|
| 2026-12-11 | 최초 작성 (US 입고 유형별 확정 방식 통합, 코드 기준) | Wooju(Landa) |
