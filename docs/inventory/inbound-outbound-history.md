---
sidebar_label: Inventory In/Out History (입/출고 내역)
sidebar_position: 10
author: Wooju(Landa)
created: "2026-09-15"
updated: "2026-12-11"
countries: [us]
---

import AnnotatedImage from '@site/src/components/AnnotatedImage';

# 📍 Inventory In/Out History (입/출고 내역)

> 스토어 간 재고 이동이 **출고 요청 → 출고 → 입고 확정**까지 어떻게 진행되었는지 한 화면에서 확인하는 메뉴입니다.
>
> 경로 : <span className="path-badge">IIC BO > Inventory > Inventory In/Out History</span>

## 👉 언제 사용하나요?

- 스토어·물류 간 이동 건이 **입고 확정까지 완료되었는지** 확인할 때
- 이동 건의 **출고 수량과 입고 확정 수량**을 비교할 때

## 1. 조회

<AnnotatedImage
  src={require('./img/inbound-outbound-history-us-01.png').default}
  alt="Inventory In/Out History 검색 조건 — From / To Store Location, Search Period"
  boxes={[
    {x: 1.2, y: 10.9, w: 50.1, h: 9.3},
    {x: 12.3, y: 24.1, w: 28.9, h: 2.5},
  ]}
/>

출발(**From Store Location**)과 도착(**To Store Location**) 스토어·로케이션을 선택하고, 기간 기준을 고른 뒤 **Search**를 클릭합니다.<br/>
기간 기준은 `Request Date`(출고 요청일) / `Confirmed Inbound Date`(입고 확정일) / `Registration Date`(등록일) 중에서 선택합니다.

| 검색 조건 | 설명 | 비고 |
|---|---|---|
| **From Store Location**<br/><span className="label-sub">출발 스토어</span> | 출발 Brand / BP / Store / Location 선택 | <mark>**상위 항목을 먼저 선택**</mark>해야 하위 항목 선택 가능 |
| **To Store Location**<br/><span className="label-sub">도착 스토어</span> | 도착 Brand / BP / Store / Location 선택 | <mark>**상위 항목을 먼저 선택**</mark>해야 하위 항목 선택 가능 |
| **Type**<br/><span className="label-sub">이동 유형</span> | `S2S`(스토어 → 스토어) / `L2S`(물류 창고 → 스토어) / `S2L`(스토어 → 물류 창고) | 기본: `All` |
| **Search Period**<br/><span className="label-sub">조회 기간</span> | 기간 기준 선택 후 조회 기간 입력 | • 기준: `Request Date` / `Confirmed Inbound Date` / `Registration Date`<br/>• 기본: `Registration Date`, 최근 30일 |
| **Keyword**<br/><span className="label-sub">검색어</span> | 제품 코드/명, 바코드, Created By, Approved By | 2자 이상 입력 |

- `Request Date` 기준으로 검색하면, 출고 요청 없이 바로 등록한 출고 건은 조회되지 않습니다.
- **Excel Export**로 현재 조건의 목록을 다운로드할 수 있습니다.

<div className="blockquote-gray">

> 목록에는 <mark>**출고가 완료(재고 차감)된 건**</mark>부터 표시됩니다.<br/>
> 출고 등록만 되고 완료 전인 건은 표시되지 않습니다.

</div>

## 2. 목록에서 확인할 수 있는 것

<AnnotatedImage
  src={require('./img/inbound-outbound-history-us-02.png').default}
  alt="Inventory In/Out History 목록 — 출고 요청 · 출고 · 입고 확정 수량, Created By / Approved By"
  boxes={[
    {x: 65.3, y: 43.5, w: 21.8, h: 55.5},
    {x: 87.1, y: 43.5, w: 10.4, h: 55.5},
  ]}
/>

| 컬럼 | 설명 |
|---|---|
| **Request Date**<br/><span className="label-sub">출고 요청일</span> | 출고 요청 등록 일시<br/>요청 없이 바로 출고 등록한 건은 `-` |
| **Confirmed Inbound Date**<br/><span className="label-sub">입고 확정일</span> | 입고 확정 일시<br/>확정 전에는 `-` |
| **Registration Date**<br/><span className="label-sub">등록일</span> | 출고 완료(재고 차감) 일시 |
| **In/Outbound Type**<br/><span className="label-sub">이동 유형</span> | `S2S` / `L2S` / `S2L` |
| **Brand**<br/><span className="label-sub">브랜드</span> | 브랜드명 |
| **From Store Location**<br/><span className="label-sub">출발 스토어</span> | 출발 스토어 코드 / 명 |
| **From Location Information**<br/><span className="label-sub">출발 로케이션</span> | 출발 로케이션 코드 / 명 |
| **To Store Location**<br/><span className="label-sub">도착 스토어</span> | 도착 스토어 코드 / 명 |
| **To Location Information**<br/><span className="label-sub">도착 로케이션</span> | 도착 로케이션 코드 / 명 |
| **Product Info**<br/><span className="label-sub">제품</span> | 제품 코드 / 명 / 바코드 |
| **Product Category 1 / 2**<br/><span className="label-sub">제품 카테고리</span> | 제품 카테고리 |
| **Outbound Request Qty**<br/><span className="label-sub">출고 요청 수량</span> | 출고 요청 수량<br/>요청 없이 바로 출고 등록한 건은 `-` |
| **Outbound Qty**<br/><span className="label-sub">출고 수량</span> | 실제 출고된 수량 |
| **Confirmed Inbound Qty**<br/><span className="label-sub">입고 확정 수량</span> | 도착 스토어에서 입고 확정한 수량<br/>확정 전에는 `-` |
| **Created By**<br/><span className="label-sub">처리 계정</span> | 출고 완료를 처리한 계정<br/>WMS(LXP) 등 연동으로 완료된 건은 연동 시스템명(예: `PANTOS`)으로 표시 |
| **Approved By**<br/><span className="label-sub">입고 확정자</span> | 입고를 확정한 계정<br/>확정 전에는 `-` |

- **Outbound Request Qty**(출고 요청 수량), **Outbound Qty**(출고 수량), **Confirmed Inbound Qty**(입고 확정 수량)를 비교해 이동 진행 상황을 확인할 수 있습니다.
- **Created By**(출고 완료 처리 계정)와 **Approved By**(입고 확정자)로 처리한 계정을 확인할 수 있습니다.

## 📋 수정 이력

| 수정일자 | 내용 | 수정자 |
|---|---|---|
| 2026-09-15 | 최초 작성 | Wooju(Landa) |
| 2026-10-04 | 메뉴 내용 작성 | Wooju(Landa) |
| 2026-12-11 | 화면 이미지 추가 (검색 조건 · 목록 컬럼 정리) | Wooju(Landa) |
