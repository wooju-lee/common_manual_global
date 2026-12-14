---
sidebar_label: S2S Store Transfer Outbound (S2S 스토어 간 출고)
sidebar_position: 3
author: Wooju(Landa)
created: "2026-09-15"
updated: "2026-12-11"
countries: [us]
---

import AnnotatedImage from '@site/src/components/AnnotatedImage';

# 📍 S2S Store Transfer Outbound (S2S 스토어 간 출고)

> S2S : Store To Store로, 같은 법인 안의 스토어 간 재고를 이동하는 출고 유형을 의미합니다.<br/>
> 출고 스토어에서 출고를 등록하면 NetSuite TO 생성 후 출고가 완료되고, 입고 스토어에 입고 예정 건이 생깁니다.
>
> 👉 **[출고 유형 비교 바로가기](/docs/inventory/outbound/c2c-outbound#출고-유형)**
>
> 경로 : <span className="path-badge">IIC BO > Inventory > Outbound List</span>

<div className="blockquote-mint">

> <mark>**US S2S 출고는 NetSuite TO(Transfer Order)와 연동되며, WMS(LXP)는 거치지 않습니다.**</mark><br/>
> NetSuite TO가 생성되면 바로 `Outbound Completed`(출고 완료)로 바뀌고, 출고 스토어 실재고가 차감됩니다.

</div>

## 👉 S2S 출고 순서

> **출고 등록** → **NetSuite TO 생성** → **출고 완료 · 입고 예정 생성** → **입고 스토어 입고 확정**

| Step | 처리 내용 | 처리 주체 |
|:---:|---|---|
| **1** | 출고 스토어 / 입고 스토어 · 제품 · 수량을 지정해 출고 등록<br/>상태는 `Outbound Planned`(출고 예정)이며, 출고 수량만큼 출고 대기 수량이 잡힙니다. | 👤 출고 스토어 |
| **2** | NetSuite로 TO 생성 요청<br/>상태는 `Pending Registration`(출고 등록 대기)입니다. | ⚙️ 자동 |
| **3** | NetSuite TO 생성 성공 시 `Outbound Completed`(출고 완료)<br/>출고 대기를 해제하고 출고 스토어 실재고를 차감한 뒤, NetSuite로 TO 출고(Fulfillment)를 전송합니다. | ⚙️ 자동 |
| **4** | 입고 스토어에 S2S 입고 예정 건(`Pending Inbound`) 생성 | ⚙️ 자동 |
| **5** | 입고 스토어에서 실물 확인 후 입고 확정 → 실재고 가산 | 👤 입고 스토어 |

<div className="blockquote-gray">

> 입고 예정 건 조회와 확정 방법은 입고 메뉴에서 안내합니다.<br/>
> 👉 **[Inbound List 바로가기](/docs/inventory/inbound/inbound-list)** · 👉 **[Inbound Confirm 바로가기](/docs/inventory/inbound/inbound-confirm)**

</div>

## 1. 출고 등록

**Outbound List** 화면의 **Outbound Registration / Request** 버튼 → **General Outbound** 탭에서 4단계로 등록합니다.<br/>
버튼은 Outbound List 메뉴의 쓰기(Write) 권한이 있는 계정에만 표시됩니다.

| Step | 화면 | 입력 내용 |
|:---:|---|---|
| **1** | Select Outbound Store | 처리 방식 선택 후 출고 Brand · BP · Store · Location 선택 |
| **2** | Search Inbound Store | 입고 BP · Store · Location 선택 |
| **3** | Select Outbound Product | 출고 로케이션 재고 중 출고할 제품 선택 |
| **4** | Enter Outbound Information | 출고 요청일 · 제품별 수량 입력 후 **Register** |

### Step 1. 처리 방식 · 출고 스토어 선택

<AnnotatedImage
  src={require('./img/s2s-store-transfer-outbound-us-01.png').default}
  alt="Step 1 — 처리 방식 선택 후 출고 스토어 · 로케이션 선택"
  maxWidth="720px"
  boxes={[
    {x: 2.1, y: 33.3, w: 96.1, h: 8.5},
    {x: 3.6, y: 51.4, w: 92.7, h: 7.4},
    {x: 92.0, y: 92.7, w: 6.1, h: 4.7},
  ]}
/>

1. 처리 방식을 선택합니다.
   - **Register Outbound**(출고 등록) : 등록 즉시 출고가 생성되고 NetSuite 연동이 시작됩니다.
   - **Request Outbound**(출고 요청) : 승인자가 승인한 뒤 출고가 생성됩니다. 👉 **[출고 요청 승인 바로가기](#request-outbound)**
2. 출고 Brand → BP → Store → Location 순서로 선택하고 **Next**를 클릭합니다.

- 출고 로케이션에서 재고 실사가 진행 중이면 출고를 등록할 수 없습니다.

### 출고 / 입고 스토어 노출 기준 {#store-dropdown}

스토어 드롭다운에 표시되는 스토어는 <mark>**처리 방식과 계정에 설정된 권한에 따라 다릅니다.**</mark>

| 처리 방식 | 출고 스토어 | 입고 스토어 |
|---|---|---|
| **Register Outbound**<br/><span className="label-sub">출고 등록</span> | 계정에 설정된 **스토어**만 표시 | 선택한 BP의 **모든 스토어** 표시 |
| **Request Outbound**<br/><span className="label-sub">출고 요청</span> | 선택한 BP의 **모든 스토어** 표시 | 계정에 설정된 **스토어**만 표시 |

- 출고 등록은 내 스토어 재고를 다른 스토어로 보내는 것이므로, 출고 스토어가 내 스토어로 제한됩니다.
- 출고 요청은 다른 스토어에 내 스토어로 보내달라고 요청하는 것이므로, 입고 스토어가 내 스토어로 제한됩니다.

### Step 2. 입고 스토어 선택

<AnnotatedImage
  src={require('./img/s2s-store-transfer-outbound-us-02.png').default}
  alt="Step 2 — 입고 BP · Store · Location 선택"
  maxWidth="720px"
  boxes={[
    {x: 26.8, y: 44.5, w: 69.6, h: 8.5},
    {x: 2.0, y: 73.3, w: 96.1, h: 12.4},
  ]}
/>

1. 입고 BP → Store → Location을 선택합니다.<br/>
   Brand는 출고 Brand로 고정됩니다.
2. 하단 **Inbound Store** 영역에서 선택 내용을 확인하고 **Next**를 클릭합니다.

- 출고 · 입고 로케이션이 모두 스토어 로케이션이면 출고 유형이 `S2S`로 정해집니다.
- 입고 스토어 목록에는 출고 스토어가 표시되지 않습니다.<br/>
  같은 스토어 안에서 로케이션만 옮길 때는 재고 이동으로 처리합니다. 👉 **[Inventory Movement 바로가기](/docs/inventory/movement/transfer)**

### Step 3. 출고 제품 선택

<AnnotatedImage
  src={require('./img/s2s-store-transfer-outbound-us-03.png').default}
  alt="Step 3 — 출고 제품 검색 후 체크박스로 선택"
  maxWidth="720px"
  boxes={[
    {x: 3.6, y: 38.4, w: 92.7, h: 5.3},
    {x: 2.6, y: 54.6, w: 2.4, h: 37.0},
  ]}
/>

1. Product Category · 제품 코드/명으로 검색합니다.
2. 출고할 제품을 체크하고 **Next**를 클릭합니다.

- 출고 로케이션에 재고가 있는 제품만 조회되며, `Available Qty`(가용 재고)가 함께 표시됩니다.

### Step 4. 출고 정보 · 수량 입력

<AnnotatedImage
  src={require('./img/s2s-store-transfer-outbound-us-04.png').default}
  alt="Step 4 — 출고 유형 S2S 확인, 수량 입력 후 Register"
  maxWidth="720px"
  boxes={[
    {x: 92.6, y: 32.9, w: 4.0, h: 15.6},
    {x: 82.0, y: 73.9, w: 11.6, h: 12.4},
    {x: 89.8, y: 92.6, w: 8.2, h: 4.8},
  ]}
/>

1. 출고 · 입고 스토어 영역에 `S2S`가 표시되는지 확인합니다.
2. `Outbound Request Date`(출고 요청일)를 입력합니다.<br/>
   입력하지 않으면 출고 스토어 시간대 기준 오늘 날짜로 등록됩니다.
3. 제품별 `Outbound Request Qty`(출고 요청 수량)를 입력하고 **Register**를 클릭합니다.

- 출고 수량은 **1 이상**, **`Available Qty`(가용 재고) 이하**로 입력합니다.
- 그 밖의 등록 조건은 👉 **[주요 제약 사항](#constraints)**을 확인해 주세요.

## 2. 출고 상태 · 재고 반영

| 상태 | 의미 | 출고 스토어 재고 |
|---|---|---|
| **Outbound Planned**<br/><span className="label-sub">출고 예정</span> | 출고 등록 완료, NetSuite 연동 전 | 출고 대기 수량(Outbound Pending Qty) 증가<br/>가용 재고 감소, 실재고 그대로 |
| **Pending Registration**<br/><span className="label-sub">출고 등록 대기</span> | NetSuite로 TO 생성을 요청한 상태 | 출고 대기 유지 |
| **Outbound Completed**<br/><span className="label-sub">출고 완료</span> | NetSuite TO 생성 성공 | 출고 대기 해제 + <mark>**실재고 차감**</mark><br/>입고 스토어에 입고 예정 건 생성 |
| **Registration Failed**<br/><span className="label-sub">등록 실패</span> | NetSuite TO 생성 실패 | 출고 대기 유지 |

- US S2S는 WMS를 거치지 않으므로 `Outbound Registered`(등록 완료) 상태 없이 바로 `Outbound Completed`가 됩니다.
- 상태는 연동 결과에 따라 자동으로 바뀌며, 직접 변경할 수 없습니다.
- NetSuite TO가 생성되면 목록 · 상세의 `I/V No.`에 TO 번호가 표시됩니다.<br/>
  TO 생성 전에는 BO 출고 번호가 표시됩니다.

<div className="blockquote-warning">

> <mark>**`Registration Failed` 건은 화면에서 재전송하거나 취소할 수 없습니다.**</mark><br/>
> 출고 대기 수량이 잡혀 있으므로, 시스템 Operation 채널(Slack)을 통해 IT팀에 문의해 주세요.

</div>

## 3. 출고 요청 승인 (Request Outbound) {#request-outbound}

Step 1에서 **Request Outbound**를 선택하면, 승인자가 승인한 뒤 출고가 생성됩니다.<br/>
<mark>**요청 등록 시점부터 출고 스토어 재고가 출고 대기 수량으로 잡힙니다.**</mark>

> **출고 요청 등록** → **Outbound Request List 확인** → **승인 / 반려** → **출고 생성**

| 상태 | 설명 |
|---|---|
| **Request Pending**<br/><span className="label-sub">승인 대기</span> | 요청 등록, 출고 대기 수량 확보 |
| **Approved (Registered)**<br/><span className="label-sub">승인 · 출고 등록</span> | 승인 → 출고가 생성되어 `Outbound Planned`부터 진행 |
| **Rejected**<br/><span className="label-sub">반려</span> | 반려 → 출고 대기 수량 해제 |

- 요청 건은 **Outbound Request List** 탭에서 확인합니다.
- <mark>**Outbound List 메뉴의 승인(Approval) 권한이 있고, 출고 스토어를 담당하는 계정만**</mark> 승인 · 반려할 수 있습니다.
- 출고 로케이션이 재고 실사 중이면 승인할 수 없습니다.

## 4. 출고 내역 확인

**Outbound List** 탭에서 Type `S2S`로 조회하고, 행을 클릭하면 출고 상세 화면으로 이동합니다.

- **Outbound Information**에서 `Outbound Method`(Package · Direct Delivery · Quick Delivery · ETC)와 `Carrier / Tracking No.`를 직접 입력하고 **Save**할 수 있습니다.<br/>
  출고 상태와 관계없이 수정할 수 있습니다.
- `Outbound Completed` 이후에는 **Label Registration**으로 배송사 라벨 발급을 요청할 수 있습니다.<br/>
  배송사(FedEx · UPS)와 Service Type(Ground · Express)을 선택하며, 출고 1건당 1회만 요청할 수 있습니다.
- 라벨이 발급(`Issued`)되면 **Label Print**로 라벨을 출력합니다.

## 5. 주요 제약 사항 {#constraints}

| 항목 | 내용 |
|---|---|
| **같은 법인만 가능** | 출고 스토어와 입고 스토어가 <mark>**같은 법인**</mark>이어야 합니다. |
| **재고 실사 중 출고 불가** | 출고 스토어 · 로케이션에서 재고 실사가 진행 중이면 출고할 수 없습니다. |
| **최대 300 SKU** | 출고 1건에 담을 수 있는 제품은 최대 300개(SKU)입니다. |
| **같은 제품 중복 불가** | 출고 1건 안에 같은 제품 코드를 두 번 넣을 수 없습니다.<br/>수량을 합쳐 한 줄로 입력합니다. |
| **입고 스토어 주소 필수** | 입고 스토어의 <mark>**마스터 주소**</mark>가 없거나 잘못되면 출고 등록이 되지 않습니다. |

<div className="qna-section">

## ❓ FAQ

> **Q. 출고 등록이 되지 않아요.**
>
> A. 출고 로케이션이 <u>재고 실사 중</u>인지, 출고 수량이 <u>가용 재고</u>를 초과하지 않는지 확인해 주세요.<br/>
> 출고 · 입고 스토어가 <u>같은 법인</u>인지, 입고 스토어의 <u>마스터 주소</u>가 등록되어 있는지도 확인해 주세요.

> **Q. 출고 완료 후 입고 스토어 재고는 언제 늘어나나요?**
>
> A. 출고 완료 시점에는 입고 스토어에 입고 예정 건만 생깁니다.<br/>
> 입고 스토어가 실물을 확인하고 입고 확정해야 실재고가 늘어납니다. 👉 **[Inbound Confirm 바로가기](/docs/inventory/inbound/inbound-confirm)**

> **Q. 출고를 취소할 수 있나요?**
>
> A. US S2S 출고는 화면에서 취소할 수 없습니다.<br/>
> 잘못 등록했다면 IT팀에 문의해 주세요.

</div>

## 📋 수정 이력

| 수정일자 | 내용 | 수정자 |
|---|---|---|
| 2026-09-15 | 최초 작성 | Wooju(Landa) |
| 2026-11-03 | 메뉴명 변경(스토어 간 이동 출고 → 스토어 간 출고), 제약 사항 추가 (Transfer Order 문서 이관) | Wooju(Landa) |
| 2026-12-11 | 등록 절차 · 상태별 재고 반영 추가 (코드 기준, NetSuite TO) | Wooju(Landa) |
