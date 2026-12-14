---
sidebar_label: Inbound List (입고 목록 · 유형)
sidebar_position: 1
author: Wooju(Landa)
created: "2026-12-11"
countries: [us]
---

import AnnotatedImage from '@site/src/components/AnnotatedImage';

# 📍 Inbound List (입고 목록 · 유형)

> 스토어 · 창고로 들어오는 모든 입고 예정 건과 확정 결과를 조회하는 화면입니다.<br/>
> 입고는 유형(Type)과 생성 경로(Channel)에 따라 연동 시스템과 확정 방식이 다릅니다.
>
> 경로 : <span className="path-badge">IIC BO > Inventory > Inbound List</span>

<div className="blockquote-mint">

> <mark>**US 입고는 NetSuite ERP와 연동됩니다.**</mark><br/>
> C2C(SAP) 입고는 NetSuite Purchase Order로, S2S · L2S · S2L 입고는 NetSuite TO로 처리됩니다.

</div>

## 1. 입고 유형

| Type | 의미 | 생성 경로 (Channel) | 연동 | 입고 확정 |
|---|---|---|---|---|
| **C2C** | Corporation To Corporation<br/>한국 본사 → US 법인 | `SAP` : 한국 본사 SAP 입고 예정 정보(ASN)로 자동 생성 | NetSuite PO 생성 → 확정 시 Item Receipt<br/>WMS(LXP) 창고 입고는 WMS로도 전송 | 스토어 : 👤 수기 확정<br/>WMS 창고 : ⚙️ 자동 확정 |
| | | `MANUAL` : BO에서 수기 등록 | 없음 (BO만 반영) | 👤 수기 확정 |
| **S2S** | Store To Store<br/>스토어 → 스토어 | `TO_INBOUND` : 출고 스토어의 출고 등록으로 생성<br/>(NetSuite TO 생성 직후) | 확정 시 NetSuite TO 입고(Receipt) | 👤 입고 스토어 확정 |
| **L2S** | Logistics To Store<br/>물류 창고 → 스토어 | `TO_INBOUND` : 본사의 출고 등록으로 생성<br/>(WMS(LXP) 출고 완료 후) | 확정 시 NetSuite TO 입고(Receipt) | 👤 입고 스토어 확정 |
| **S2L** | Store To Logistics<br/>스토어 → 물류 창고 (반품) | `TO_INBOUND` : 스토어의 출고 등록으로 생성<br/>(WMS(LXP) 창고 입고 후) | 확정 시 NetSuite TO 입고(Receipt) | ⚙️ 생성과 동시에 자동 확정 |

- 수기 등록 방법은 👉 **[Inbound Registration (수기 입고 등록)](/docs/inventory/inbound/c2c-manual-inbound)**, 확정 방법은 👉 **[Inbound Confirm (입고 확정)](/docs/inventory/inbound/inbound-confirm)**에서 안내합니다.
- S2S · L2S · S2L 입고의 출고 등록은 출고 메뉴에서 안내합니다. 👉 **[Outbound 바로가기](/docs/inventory/outbound/s2s-store-transfer-outbound)**

<div className="blockquote-gray">

> 입고 예정 건이 생성되면 입고 스토어의 입고 예정 수량이 늘어납니다.<br/>
> <mark>**실재고(On-hand)는 입고 확정 후에 늘어납니다.**</mark> 👉 **[Inventory List 바로가기](/docs/inventory/inventory-list)**

</div>

## 2. 입고 목록 조회

검색 조건을 입력하고 **Search**를 클릭합니다.<br/>
목록의 행을 클릭하면 입고 상세 화면으로 이동합니다.

<AnnotatedImage
  src={require('./img/inbound-list-01.png').default}
  alt="Inbound List — 검색 조건과 입고 목록"
  boxes={[
    {x: 12, y: 29.1, w: 40.2, h: 3.3},
    {x: 2.1, y: 82.2, w: 96.8, h: 10.7},
  ]}
/>

### 검색 조건

| 항목 | 설명 |
|---|---|
| **BP** · **From Store** · **To Store** | 출고 · 입고 스토어 기준으로 조회 |
| **Type / Channel** | 입고 유형과 생성 경로 선택 |
| **Inbound Status** | `Pending Inbound`(입고 예정) · `Inbound Confirmed`(입고 확정) · `Inbound Canceled`(입고 취소) |
| **Search Period** | 등록일 등 기준 일자 선택 후 기간 입력 |
| **Keyword** | B/L No. · I/V No. · 제품 코드 · 제품명, 2자 이상 입력 |

### 목록 컬럼

| 컬럼 | 설명 |
|---|---|
| **Registration Date** | 입고 예정 건이 생성된 일시 |
| **Inbound Status** | 입고 상태 |
| **Type** · **Channel** | 입고 유형 · 생성 경로 |
| **B/L No.** · **I/V No.** | 선하증권 번호 · 인보이스 번호 (S2S · L2S · S2L은 I/V No.에 출고 번호 표시) |
| **Order No.** | C2C(SAP) 입고의 <mark>**NetSuite Purchase Order 번호**</mark> |
| **From / To Store Location** · **Location Information** | 출고 · 입고 스토어와 로케이션 |
| **Expected / Confirmed Inbound Qty** | 입고 예정 수량 · 확정 수량 |
| **Expected / Confirmed Inbound Date** | 입고 예정일 · 확정일 |

- 상단 **Excel Export**로 조회 결과를 내려받을 수 있습니다.
- 상단 **Inbound Registration**은 C2C 수기 입고 등록 버튼입니다.<br/>
  Write 권한이 있는 계정에만 표시됩니다.

## 3. 입고 상세

<AnnotatedImage
  src={require('./img/inbound-detail-01.png').default}
  alt="Inbound Detail — 입고 정보 · 제품 목록"
  boxes={[
    {x: 16, y: 26.2, w: 83, h: 31},
    {x: 17.2, y: 66.8, w: 80.6, h: 20.6},
  ]}
/>

입고 상세 화면에서 입고 정보와 제품별 수량을 확인합니다.

- **입고 정보** : I/V No. · Type · Channel · B/L No. · Order No. · 출고 / 입고 스토어 · 로케이션 · 등록일 · 등록자
- **제품 목록** : 제품 정보 · 카테고리 · `Expected Inbound Qty`(입고 예정 수량) · `Actual Inbound Qty`(실입고 수량) · 공급가 · 입고 예정일 · 확정일
- S2S · L2S · S2L 입고는 출고 정보(출고 번호 · 배송 정보)도 함께 표시됩니다.

## 📋 수정 이력

| 수정일자 | 내용 | 수정자 |
|---|---|---|
| 2026-12-11 | 최초 작성 (US 입고 유형별 문서를 목록 · 유형 / 수기 등록 / 입고 확정으로 통합) | Wooju(Landa) |
