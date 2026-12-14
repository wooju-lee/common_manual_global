---
sidebar_label: C2C Corporate Outbound (C2C 법인 출고)
sidebar_position: 1
author: Wooju(Landa)
created: "2026-09-15"
updated: "2026-12-11"
countries: [us]
---

import AnnotatedImage from '@site/src/components/AnnotatedImage';

# 📍 C2C Corporate Outbound (C2C 법인 출고)

> C2C : Corporation To Corporation으로, 법인 간의 거래를 통한 출고 유형을 의미합니다.<br/>
> 출고 유형은 출고 · 입고 스토어(로케이션)를 선택하면 자동으로 정해집니다.
>
> 경로 : <span className="path-badge">IIC BO > Inventory > Outbound List</span>

## 출고 유형

| 유형 | 설명 | 출발지 → 도착지 | 운영 예시 |
|:---:|---|---|---|
| **C2C** | 법인 간 이동 | 법인 → 법인 | 법인 물류 입고 후, 본사 반품이 필요해 전산 상 '재고 차감(출고)'가 필요한 경우 |
| **S2L** | 스토어 → 물류 | 스토어 → 물류 창고 <span className="info-badge">같은 법인 내에서만 허용</span> | 스토어 재고를 물류로 회송이 필요한 경우 (e.g : 스토어 반품) |
| **S2S** | 스토어 간 이동 | 스토어 → 스토어 <span className="info-badge">같은 법인 내에서만 허용</span> | 전산 상 '스토어'로 설정된 구간에서 재고 이동이 필요한 경우 |
| **L2S** | 물류 → 스토어 | 물류 창고 → 스토어 <span className="info-badge">같은 법인 내에서만 허용</span> | 물류 재고를 스토어로 분배(출고)가 필요한 경우 |

## C2C 출고 처리

<div className="blockquote-mint">

> <mark>**C2C 출고는 등록 즉시 `Outbound Completed`(출고 완료)로 처리되며, 출고 스토어 실재고가 바로 차감됩니다.**</mark><br/>
> NetSuite · WMS(LXP)로 전송하지 않고, BO 재고에서만 차감됩니다.<br/>
> 본사 반품으로 처리되므로 입고 예정 건(Inbound)은 생성되지 않습니다.

</div>

## 👉 C2C 출고 순서

> **출고 스토어 선택** → **제품 선택** → **수량 입력 · 등록** → **출고 완료 · 실재고 차감**

| Step | 처리 내용 | 처리 주체 |
|:---:|---|---|
| **1** | **Corporate Outbound** 탭에서 출고 스토어 · 로케이션 선택 | 👤 스토어 |
| **2** | 출고할 제품 선택 | 👤 스토어 |
| **3** | 제품별 출고 수량 입력 후 **Register** | 👤 스토어 |
| **4** | 즉시 `Outbound Completed`(출고 완료), 출고 스토어 실재고 차감 | ⚙️ 자동 |

## 1. 출고 등록

**Outbound List** 화면의 **Outbound Registration / Request** 버튼 → **Corporate Outbound**(법인 출고) 탭에서 등록합니다.<br/>
버튼은 Outbound List 메뉴의 쓰기(Write) 권한이 있는 계정에만 표시됩니다.

| Step | 화면 | 입력 내용 |
|:---:|---|---|
| **1** | Select Outbound Store | 출고 Brand · BP · Store · Location 선택 |
| **2** | Select Outbound Product | 출고 로케이션 재고 중 출고할 제품 선택 |
| **3** | Enter Outbound Information | 제품별 출고 수량 입력 후 **Register** |

### Step 1. 출고 스토어 선택

<AnnotatedImage
  src={require('./img/c2c-outbound-us-01.png').default}
  alt="Corporate Outbound 탭 — 출고 스토어 · 로케이션 선택, 입고는 본사 반품으로 표시"
  maxWidth="720px"
  boxes={[
    {x: 18.3, y: 11.8, w: 17.1, h: 6.3},
    {x: 4.4, y: 50.6, w: 91.2, h: 7.8},
    {x: 2.0, y: 76.9, w: 96.0, h: 11.5},
  ]}
/>

1. **Corporate Outbound** 탭을 선택합니다.
2. 출고 Brand → BP → Store → Location 순서로 선택합니다.
3. **Inbound Store** 영역에 "It will be processed as an HQ return."(본사 반품으로 처리)과 `C2C`가 표시되는지 확인하고 **Next**를 클릭합니다.

- 출고 스토어는 계정에 설정된 스토어만 표시됩니다.
- 입고 스토어를 선택하지 않으며, **Request Outbound**(출고 요청) 방식은 사용할 수 없습니다.

### Step 2 ~ 3. 제품 선택 · 수량 입력

<AnnotatedImage
  src={require('./img/c2c-outbound-us-02.png').default}
  alt="출고 수량 입력 — C2C 표시 확인, 제품별 수량 입력 후 Register"
  maxWidth="720px"
  boxes={[
    {x: 91.2, y: 40.6, w: 5.2, h: 14.4},
    {x: 79.4, y: 79.6, w: 11.5, h: 9.8},
    {x: 89.7, y: 93.9, w: 8.5, h: 4.4},
  ]}
/>

1. 출고할 제품을 체크하고 **Next**를 클릭합니다.
2. 출고 · 입고 영역에 `C2C`가 표시되는지 확인합니다.
3. 제품별 `Outbound Request Qty`(출고 요청 수량)를 입력하고 **Register**를 클릭합니다.

- 출고 수량은 **1 이상**, **`Available Qty`(가용 재고) 이하**로 입력합니다.
- 출고 요청일은 입력하지 않으며, 출고 스토어 시간대 기준 오늘 날짜로 등록됩니다.

<div className="blockquote-warning">

> <mark className="mark-red">**C2C 출고는 등록 즉시 실재고가 차감되며, 취소할 수 없습니다.**</mark><br/>
> 출고 스토어 · 제품 · 수량을 확인한 뒤 등록해 주세요.

</div>

## 2. 주요 제약 사항

| 항목 | 내용 |
|---|---|
| **재고 실사 중 출고 불가** | 출고 스토어 · 로케이션에서 재고 실사가 진행 중이면 출고할 수 없습니다. |
| **최대 300 SKU** | 출고 1건에 담을 수 있는 제품은 최대 300개(SKU)입니다. |
| **같은 제품 중복 불가** | 출고 1건 안에 같은 제품 코드를 두 번 넣을 수 없습니다.<br/>수량을 합쳐 한 줄로 입력합니다. |
| **출고 요청 불가** | 바로 등록만 가능하며, 승인 절차(**Request Outbound**)는 없습니다. |

## 3. 출고 내역 확인

**Outbound List** 탭에서 Type `C2C`로 조회하고, 행을 클릭하면 출고 상세 화면으로 이동합니다.

- 상태는 등록 시점부터 `Outbound Completed`(출고 완료)입니다.
- **Outbound Information**에서 `Outbound Method`와 `Carrier / Tracking No.`를 직접 입력하고 **Save**할 수 있습니다.
- C2C 출고는 입고 예정 건이 생기지 않으므로 **Inbound List**에서는 조회되지 않습니다.

<div className="qna-section">

## ❓ FAQ

> **Q. C2C 출고 내역이 NetSuite에도 반영되나요?**
>
> A. 아니요.<br/>
> C2C 출고는 BO 재고에서만 차감되며, NetSuite · WMS(LXP)로 전송되지 않습니다.

> **Q. 잘못 등록한 C2C 출고를 되돌릴 수 있나요?**
>
> A. 화면에서 취소할 수 없습니다.<br/>
> 재고 보정이 필요하면 IT팀에 문의해 주세요.

</div>

## 📋 수정 이력

| 수정일자 | 내용 | 수정자 |
|---|---|---|
| 2026-09-15 | 최초 작성 | Wooju(Landa) |
| 2026-11-03 | 출고 유형 비교표 이관(S2L 문서 → C2C), C2C 처리 방식 · 제약 사항 추가 | Wooju(Landa) |
| 2026-12-11 | 등록 절차 · 연동 없음 · 취소 불가 추가 (코드 기준, Corporate Outbound) | Wooju(Landa) |
