---
sidebar_label: Inventory Snapshot · Store (재고 스냅샷 · 일반)
sidebar_position: 1
author: Wooju(Landa)
created: "2026-09-15"
updated: "2026-11-03"
countries: [us]
---

import AnnotatedImage from '@site/src/components/AnnotatedImage';

# 📍 Inventory Snapshot · Store (재고 스냅샷 · 일반)

> 매장별 일자 기준 재고 스냅샷을 조회하는 기능입니다.
>
> 경로 : `Inventory > Snapshot`

## 👉 스냅샷이란?

| 항목 | 내용 |
|---|---|
| **저장 시점** | 스토어 현지 시간 기준 매일 23:00 자동 저장 |
| **저장 대상** | 전 스토어 / 로케이션의 재고 |
| **용도** | 과거 특정일의 재고 확인, 마감 재고 확인 |
| **SAP 전송** | 매일 01:00(스토어 현지 시간)에 전일 23:00 스냅샷을 한국 본사(SAP)로 전송 |

<div className="blockquote-gray">

> 스냅샷은 저장 시점의 재고를 "사진 찍듯" 기록한 것이므로, 이후의 판매 · 입출고 · 이동 · 조정은 반영되지 않습니다.<br/>
> 현재 재고는 실시간 재고 조회를 이용해 주세요. 👉 **[Inventory List 바로가기](/docs/inventory/inventory-list)**

</div>

## 1. 리스트 검색

<AnnotatedImage
  src={require('./img/snapshot-general-us-01.png').default}
  alt="Inventory Snapshot — Store, Save Date(필수) 검색 조건 및 Excel Export"
  boxes={[
    {x: 11.2, y: 17.8, w: 18.0, h: 2.7},
    {x: 11.2, y: 24.3, w: 8.5, h: 2.8},
    {x: 91.7, y: 39.7, w: 5.9, h: 2.7},
  ]}
/>

| 검색 조건 | 설명 | 비고 |
|---|---|---|
| **Brand / BP** | 브랜드, BP 선택 | |
| **Store** | 스토어 선택 (복수 선택 가능) | 필수 |
| **Location** | 스토어 내 로케이션 선택 (복수 선택 가능) | |
| **조회 날짜** | 조회할 스냅샷 일자 (하루 단위) | 필수 |
| **검색어** | 제품 코드 / 제품명 / 바코드 | 2자 이상 입력 |

- 스토어와 조회 날짜를 선택해야 조회됩니다.
- 조회 결과는 엑셀로 다운로드할 수 있습니다.

<div className="qna-section">

## ❓ FAQ

> **Q. 스냅샷이 없는 날짜를 조회하면 어떻게 되나요?**
>
> A. 해당 날짜에 스냅샷이 저장되지 않았다면 조회 결과가 비어 있습니다.<br/>
> 스냅샷은 매일 자동 저장되지만, 시스템 점검 등의 사유로 누락될 수 있습니다.

> **Q. 실시간 재고와 수량이 다른 이유는 무엇인가요?**
>
> A. 스냅샷은 저장 시점의 재고이므로, 그 이후의 입출고 · 이동 · 조정이 반영되지 않습니다.

</div>

## 📋 수정 이력

| 수정일자 | 내용 | 수정자 |
|---|---|---|
| 2026-09-15 | 최초 작성 | Wooju(Landa) |
| 2026-11-03 | 재고 스냅샷 조회(Overview) 문서 내용 이관 (코드 기준 검증) | Wooju(Landa) |
| 2026-11-03 | 스냅샷이란? 표에 SAP 전송 시점 추가 | Wooju(Landa) |
