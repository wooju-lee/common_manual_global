---
sidebar_label: L2S Distribution Outbound (L2S 분배 출고)
sidebar_position: 4
author: Wooju(Landa)
created: "2026-09-15"
updated: "2026-12-11"
countries: [us]
---

import AnnotatedImage from '@site/src/components/AnnotatedImage';

# 📍 L2S Distribution Outbound (L2S 분배 출고)

> L2S : Logistics To Store로, 물류 창고 재고를 스토어로 분배하는 출고 유형을 의미합니다.<br/>
> 물류 창고 로케이션에서 출고를 등록하면 WMS(LXP)가 실물을 출고하고, 입고 스토어에 입고 예정 건이 생깁니다.
>
> 👉 **[출고 유형 비교 바로가기](/docs/inventory/outbound/c2c-outbound#출고-유형)**
>
> 경로 : <span className="path-badge">IIC BO > Inventory > Outbound List</span>

<div className="blockquote-mint">

> <mark>**US L2S 출고는 NetSuite TO 생성 → WMS(LXP) 출고 요청 순서로 연동됩니다.**</mark><br/>
> WMS(LXP)에서 출고 완료를 보내야 `Outbound Completed`(출고 완료)가 되고, 물류 창고 실재고가 차감됩니다.

</div>

## 👉 L2S 출고 순서

> **출고 등록** → **NetSuite TO 생성** → **WMS(LXP) 출고 요청 · 접수** → **WMS 출고 완료** → **입고 스토어 입고 확정**

| Step | 처리 내용 | 처리 주체 |
|:---:|---|---|
| **1** | 물류 창고 로케이션 → 입고 스토어 · 제품 · 수량 · 출고 태그를 지정해 출고 등록<br/>상태는 `Outbound Planned`(출고 예정)이며, 출고 수량만큼 출고 대기 수량이 잡힙니다. | 👤 본사 물류 |
| **2** | NetSuite로 TO 생성 요청 → 성공 시 WMS(LXP)로 출고 요청<br/>상태는 `Pending Registration`(출고 등록 대기)입니다. | ⚙️ 자동 |
| **3** | WMS(LXP)가 출고 요청을 접수하면 `Outbound Registered`(등록 완료) | ⚙️ 자동 |
| **4** | WMS(LXP) 출고 완료 수신 시 `Outbound Completed`(출고 완료)<br/>출고 대기를 해제하고 창고 실재고를 차감한 뒤, NetSuite로 TO 출고(Fulfillment)를 전송합니다. | ⚙️ 자동 |
| **5** | 입고 스토어에 L2S 입고 예정 건(`Pending Inbound`) 생성 | ⚙️ 자동 |
| **6** | 입고 스토어에서 실물 확인 후 입고 확정 → 실재고 가산 | 👤 입고 스토어 |

<div className="blockquote-gray">

> 입고 예정 건 조회와 확정 방법은 입고 메뉴에서 안내합니다.<br/>
> 👉 **[Inbound List 바로가기](/docs/inventory/inbound/inbound-list)** · 👉 **[Inbound Confirm 바로가기](/docs/inventory/inbound/inbound-confirm)**

</div>

## 1. 출고 등록

**Outbound List** 화면의 **Outbound Registration / Request** 버튼 → **General Outbound** 탭에서 등록합니다.<br/>
등록 단계와 스토어 노출 기준은 S2S 출고와 같습니다. 👉 **[S2S 출고 등록 바로가기](/docs/inventory/outbound/s2s-store-transfer-outbound#1-출고-등록)**

- 버튼은 Outbound List 메뉴의 쓰기(Write) 권한이 있는 계정에만 표시됩니다.
- **Register Outbound**(출고 등록)는 출고 창고가 계정에 설정된 스토어여야 합니다.

### Step 1 ~ 2. 출고 창고 · 입고 스토어 선택

<AnnotatedImage
  src={require('./img/l2s-distribution-outbound-us-01.png').default}
  alt="Step 2 — 출고 창고(US1006 / 1110) 확인 후 입고 스토어 선택"
  maxWidth="720px"
  boxes={[
    {x: 2.0, y: 59.1, w: 96.1, h: 12.1},
    {x: 26.8, y: 44.5, w: 69.6, h: 8.5},
  ]}
/>

1. Step 1에서 처리 방식을 선택하고, 출고 Store에 물류 창고, Location에 창고 로케이션을 선택합니다.
2. Step 2에서 입고 BP → Store → Location을 선택합니다.

- 출고 로케이션이 창고(Warehouse) 로케이션이고 입고 로케이션이 스토어 로케이션이면 출고 유형이 `L2S`로 정해집니다.
- 같은 법인 · 입고 스토어 주소 등 등록 조건은 👉 **[주요 제약 사항](#constraints)**을 확인해 주세요.

### Step 3 ~ 4. 제품 · 출고 태그 · 수량 입력

<AnnotatedImage
  src={require('./img/l2s-distribution-outbound-us-02.png').default}
  alt="Step 4 — 출고 유형 L2S 확인, Outbound Order Tag 선택, 수량 입력"
  maxWidth="720px"
  boxes={[
    {x: 92.6, y: 32.9, w: 4.0, h: 15.6},
    {x: 30.8, y: 57.9, w: 33.6, h: 5.2},
    {x: 82.0, y: 73.9, w: 11.6, h: 12.4},
  ]}
/>

1. Step 3에서 출고할 제품을 체크하고 **Next**를 클릭합니다.
2. Step 4에서 출고 · 입고 스토어 영역에 `L2S`가 표시되는지 확인합니다.
3. `Outbound Order Tag`(출고 태그)를 선택합니다.<br/>
   L2S 출고에서만 표시되는 필수 항목이며, 첫 번째 선택 가능한 태그(NORMAL)가 기본으로 선택됩니다.
4. `Outbound Request Date`(출고 요청일)와 제품별 `Outbound Request Qty`(출고 요청 수량)를 입력하고 **Register**를 클릭합니다.

| 출고 태그 | 선택 |
|---|---|
| NORMAL · SEEDING · TIKTOK · PS · GIFT | 선택 가능 |
| PREORDER · RX · PS Store Pickup | 목록에 표시되지만 선택 불가<br/>주문 기반 출고 · PS 연동 출고에서 자동 지정됩니다. |

- 선택한 출고 태그는 WMS(LXP) 출고 요청의 주문 유형으로 함께 전송됩니다.
- 출고 수량은 **1 이상**, **`Available Qty`(가용 재고) 이하**로 입력합니다.
- 출고 요청일을 입력하지 않으면 출고 창고 시간대 기준 오늘 날짜로 등록됩니다.
- **Request Outbound**(출고 요청)로 등록한 건의 승인 · 반려 방법은 S2S 출고와 같습니다. 👉 **[출고 요청 승인 바로가기](/docs/inventory/outbound/s2s-store-transfer-outbound#request-outbound)**

## 2. 출고 상태 · 재고 반영

| 상태 | 의미 | 출고 창고 재고 |
|---|---|---|
| **Outbound Planned**<br/><span className="label-sub">출고 예정</span> | 출고 등록 완료, 연동 전 | 출고 대기 수량(Outbound Pending Qty) 증가<br/>가용 재고 감소, 실재고 그대로 |
| **Pending Registration**<br/><span className="label-sub">출고 등록 대기</span> | NetSuite TO 생성 · WMS(LXP) 출고 요청 진행 중 | 출고 대기 유지 |
| **Outbound Registered**<br/><span className="label-sub">등록 완료</span> | WMS(LXP)가 출고 요청을 접수한 상태 | 출고 대기 유지 |
| **Outbound Completed**<br/><span className="label-sub">출고 완료</span> | WMS(LXP)가 출고를 완료한 시점 | 출고 대기 해제 + <mark>**실재고 차감**</mark><br/>입고 스토어에 입고 예정 건 생성 |
| **Registration Failed**<br/><span className="label-sub">등록 실패</span> | NetSuite TO 생성 또는 WMS(LXP) 출고 요청 실패 | 출고 대기 유지 |
| **Outbound Canceled**<br/><span className="label-sub">출고 취소</span> | 화면에서 취소했거나 WMS(LXP)에서 취소된 상태 | 출고 대기 해제 |

- 상태는 연동 결과에 따라 자동으로 바뀌며, 직접 변경할 수 없습니다.
- NetSuite TO가 생성되면 목록 · 상세의 `I/V No.`에 TO 번호가 표시됩니다.
- 출고가 완료되면 WMS(LXP)가 보낸 배송사 · 송장번호가 출고 상세의 **WMS Delivery Information**에 자동으로 표시됩니다.
- WMS(LXP)는 부분 출고를 하지 않으므로, 출고 완료 수량은 출고 요청 수량과 같습니다.

<div className="blockquote-gray">

> `Registration Failed`는 화면에서 재전송할 수 없습니다.<br/>
> 시스템 Operation 채널(Slack)을 통해 IT팀에 문의해 주세요.

</div>

## 3. 출고 취소

`Outbound Registered` 또는 `Registration Failed` 상태의 출고는 출고 상세 하단 **Outbound Canceled** 버튼으로 취소할 수 있습니다.

1. **Outbound List**에서 취소할 L2S 출고를 클릭해 상세 화면으로 이동합니다.
2. 하단 **Outbound Canceled**를 클릭하고, 확인 팝업에서 확정합니다.

- Outbound List 메뉴의 <mark>**승인(Approval) 권한**</mark>이 있고, 출고 창고를 담당하는 계정만 취소할 수 있습니다.
- 취소하면 잡혀 있던 출고 대기 수량이 해제됩니다.
- NetSuite TO가 생성된 건은 NetSuite TO가 닫히고, WMS(LXP)에 접수된 건은 WMS(LXP)로 출고 취소가 전송됩니다.

<div className="blockquote-warning">

> <mark className="mark-red">**출고 취소는 되돌릴 수 없습니다.**</mark><br/>
> `Outbound Completed` 이후에는 취소할 수 없으므로, 필요하면 IT팀에 문의해 주세요.

</div>

## 4. 주요 제약 사항 {#constraints}

| 항목 | 내용 |
|---|---|
| **같은 법인만 가능** | 출고 스토어와 입고 스토어가 <mark>**같은 법인**</mark>이어야 합니다. |
| **재고 실사 중 출고 불가** | 출고 스토어 · 로케이션에서 재고 실사가 진행 중이면 출고할 수 없습니다. |
| **최대 300 SKU** | 출고 1건에 담을 수 있는 제품은 최대 300개(SKU)입니다. |
| **같은 제품 중복 불가** | 출고 1건 안에 같은 제품 코드를 두 번 넣을 수 없습니다.<br/>수량을 합쳐 한 줄로 입력합니다. |
| **입고 스토어 주소 필수** | WMS(LXP)는 <mark>**입고 스토어의 마스터 주소**</mark>로 배송합니다.<br/>주소가 없거나 잘못되면 출고 등록이 되지 않습니다. |

<div className="qna-section">

## ❓ FAQ

> **Q. 출고 등록이 되지 않아요.**
>
> A. 출고 로케이션이 <u>재고 실사 중</u>인지, 출고 수량이 <u>가용 재고</u>를 초과하지 않는지 확인해 주세요.<br/>
> 입고 스토어가 <u>같은 법인</u>인지, 입고 스토어의 <u>마스터 주소</u>가 등록되어 있는지도 확인해 주세요.

> **Q. 입고 스토어는 언제 입고 확정할 수 있나요?**
>
> A. WMS(LXP)에서 출고가 완료되어 `Outbound Completed`가 되면 입고 스토어에 입고 예정 건이 생깁니다.<br/>
> 실물이 도착하면 입고 확정합니다. 👉 **[Inbound Confirm 바로가기](/docs/inventory/inbound/inbound-confirm)**

</div>

## 📋 수정 이력

| 수정일자 | 내용 | 수정자 |
|---|---|---|
| 2026-09-15 | 최초 작성 | Wooju(Landa) |
| 2026-11-03 | 출고 상태 · 제약 사항 추가 (Transfer Order 문서 이관) | Wooju(Landa) |
| 2026-12-11 | 등록 절차 · 출고 태그 · 취소 추가 (코드 기준, NetSuite TO · WMS) | Wooju(Landa) |
