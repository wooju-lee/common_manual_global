---
sidebar_label: Order · Transfer Guide (오더 · 재고 이동 등록)
sidebar_position: 2
author: Wooju(Landa)
created: "2026-12-01"
updated: "2026-12-01"
countries: [jp]
---

import ProcessFlow from '@site/src/components/ProcessFlow';

# 📍 Order · Transfer Guide (오더 · 재고 이동 등록)

> 물류 창고 출고 오더와 스토어 재고 이동을 등록할 때의 기준을 안내합니다.
>
> 경로 : <span className="path-badge">IPOS > Logistics Management > Order Management</span> <span className="path-badge">IPOS > Inventory Transfer</span>

<div className="blockquote-mint">

> **JP 기준 안내** : 오더와 이동은 등록하는 즉시 재고와 Maersk(WMS) 지시로 이어지고, IPOS 화면에서 취소 · 삭제할 수 없습니다.<br/>등록 전에 이 문서의 기준으로 한 번 더 확인합니다.

</div>

## 👉 어떤 메뉴를 쓰나요?

보내는 곳과 받는 곳에 따라 메뉴가 정해집니다.<br/>메뉴를 잘못 고르면 Maersk에 지시가 가지 않거나 재고 위치가 틀어집니다.

| 보내는 곳 → 받는 곳 | 메뉴 | 처리 방법 |
|---|---|---|
| **물류 창고 → 스토어 · 거래처 · 고객** | **Order Management** › Import | 엑셀로 출고 지시<br/>• 출고 로케이션 : 기본 `1110` (아래 로케이션 기준)<br/>👉 아래 **1. Order 업로드** |
| **스토어 → 다른 스토어** | ① **Transfer Request**<br/>② **Transfer Registration**<br/>③ **Transfer In** | ① 받는 스토어가 요청<br/>② 보내는 스토어가 출고 등록<br/>③ 받는 스토어가 입고 확정<br/>👉 아래 **2. Transfer** |
| **스토어 → 물류 창고 (반품)** | **Return Management** › Import (권장)<br/>또는 **Transfer Registration** | 받는 로케이션은 <mark>**`1130` QUALITY**</mark><br/>• Import : 자동 지정<br/>• Transfer Registration : 직접 선택 |
| **같은 스토어 안 로케이션** | **Transfer Registration** | 등록하면 입고까지 자동 처리 |
| **로케이션 이동 여러 건** | **Stock transfer batch Registration** › Import | 엑셀로 한 번에 등록 (스토어 → 다른 스토어는 불가) |

- 반품은 등록 즉시 Maersk로 반품입고지시가 전송되고, 입고 확정은 물류 창고(Maersk)가 합니다.

**물류 창고 로케이션 기준**

| 로케이션 | 의미 | 쓰이는 곳 |
|---|---|---|
| `1110` AVAILABLE | 가용 창고 | • Order 출고의 기본 로케이션 (Shipping Sloc Code를 비우면)<br/>• 거래처 · 고객(B2C) 오더는 <mark>**항상 `1110`에서 출고**</mark> |
| `1120` DAMAGE | 불량 창고 | 오더 · 반품의 기본 로케이션으로 쓰지 않음 |
| `1130` QUALITY | 대기 창고 (반품 검수 대기) | 스토어 → 물류 창고 반품을 <mark>**받는 로케이션**</mark> |
| `1140` PS | PS 창고 | 스토어(B2B) 오더를 PS 재고에서 내보낼 때 Shipping Sloc Code에 지정<br/>• <mark>**개발 반영 중 · 운영 반영 후 사용**</mark> |

- 번호 예 : Order `STM261202GM05` · Transfer `STM2612020013`

<div className="spaced-sections">

## 1. Order 업로드 (물류 창고 → 스토어 · 거래처 · 고객)

<ProcessFlow
  steps={[
    {no: '1', title: '양식 받기', desc: ['Order Management → Import', '→ Download Format으로 최신 양식'], statuses: [
      {k: '처리 주체', v: '운영자'},
    ]},
    {no: '2', title: '3행부터 입력', desc: ['1행 헤더 · 2행 설명은 그대로', '• 한 오더로 묶을 행은 붙여서 정렬'], statuses: [
      {k: '처리 주체', v: '운영자'},
    ]},
    {no: '3', title: 'Upload', desc: ['오더마다 Maersk로 출고지시 즉시 전송', '• 결과 건수 확인'], statuses: [
      {k: '처리 주체', v: '운영자 → 자동'},
    ]},
    {no: '4', title: '출고 확인', desc: '물류 창고가 출고하면 목록의 WMS Shipping Date가 채워짐', statuses: [
      {k: '처리 주체', v: 'Maersk'},
    ]},
  ]}
/>

### 엑셀 작성 기준

- 코드 · 수량 · DocType은 영문 · 숫자로 입력하고, 일본어는 주소와 이름에만 씁니다.
- <mark>**중간에 빈 행을 두지 않습니다.**</mark> 빈 행 아래에 데이터가 남아 있으면 업로드 전체가 거부됩니다.

| 열 | 설명 | 필수 여부 | 비고 |
|---|---|---|---|
| **Shipping request Date** | 출고 요청일 | **필수** | • `yyyymmdd` 8자리, 텍스트 서식 (예 : `20261202`)<br/>• 날짜 서식 셀은 다른 값으로 저장되어 목록 날짜 검색에 안 걸림 |
| **Client Name** | 받는 사람 · 거래처 이름 | B2C **필수** | |
| **Order Reason** | 출고 사유 코드 | **필수** | 숫자 코드, DocType과 짝이 맞아야 함 (N → B2B 사유, E → B2C 사유) |
| **Delivery Type** | 배송 방법 | **필수** | L1 퀵 · L2 택배 · L3 행낭 · L4 수출 · L5 당일배송 |
| **Item Code** | 품번 | **필수** | IPOS에 등록된 품번 |
| **Request Shipping Qty** | 출고 요청 수량 | **필수** | 출고 창고 로케이션 재고보다 많으면 오류 |
| **Shipping Account Code** | 받는 곳 코드 | **필수** | • <mark>**스토어 코드면 B2B**</mark> (스토어 입고 이동)<br/>• 스토어가 아니면 거래처(BP) 코드로 보고 **B2C** (재고 차감) |
| **Region ~ Contact2** | 주소 · 연락처 | B2C **필수** | |
| **Remarks** | 비고 | 선택 | Maersk로 함께 전달 |
| **DocType** | 오더 유형 | **필수** | `N` = B2B (스토어), `E` = B2C (거래처 · 고객) |
| **Sloc Code** | 받는 스토어 로케이션 | 선택 | B2B만 사용, 비우면 그 스토어의 첫 번째 로케이션 |
| **Shipping Sloc Code** | 내보내는 창고 로케이션 | 선택 | B2B만 사용, 비우면 `1110` (B2C는 항상 `1110`) |

### 작성 예시

Download Format 양식은 1행 헤더, 2행 설명이고 <mark>**3행부터 데이터**</mark>를 입력합니다.<br/>아래는 스토어 1곳에 품목 2개(B2B 오더 1건), 고객 1명에게 품목 1개(B2C 오더 1건)를 보내는 예시입니다.

| 열 | 헤더 (1행) | 3행 · 스토어 | 4행 · 스토어 | 5행 · 고객 |
|:---:|---|---|---|---|
| A | Shipping request Date | `20261202` | `20261202` | `20261202` |
| B | Client Name | | | `山田 太郎` |
| C | Order Reason | 〈B2B 사유 코드〉 | 〈B2B 사유 코드〉 | 〈B2C 사유 코드〉 |
| D | Delivery Type | `L2` | `L2` | `L2` |
| E | Item Code | 〈품번 A〉 | 〈품번 B〉 | 〈품번 A〉 |
| F | Request Shipping Qty | `5` | `3` | `1` |
| G | Shipping Account Code | `JP1001` | `JP1001` | `c1009` |
| H | Region | | | `東京都` |
| I | Address | | | `渋谷区神宮前1-2-3` |
| J | Detailed Address | | | `4F` |
| K | Zip Code | | | `150-0001` |
| L | Contact1 | | | `03-0000-0000` |
| M | Contact2 | | | |
| N | Remarks | | | |
| O | DocType | `N` | `N` | `E` |
| P | Sloc Code | | | |
| Q | Shipping Sloc Code | | | |

- 〈 〉는 실제 사유 코드 · 품번으로 바꿔 넣는 자리입니다. 빈 칸은 비워 둡니다.
- 3 · 4행은 받는 곳 · 날짜 · 출고 로케이션이 같아 **오더 1건**, 5행은 **별도 오더**가 되고 결과는 `3 row(s) uploaded.`입니다.
- P · Q를 비우면 받는 로케이션은 스토어의 첫 번째 로케이션, 출고 로케이션은 `1110`이 됩니다.

### 오더 번호가 묶이는 기준

위에서부터 읽으면서 <mark>**바로 윗행과 아래 값이 모두 같으면 같은 오더**</mark>로 묶고, 하나라도 다르면 새 오더 번호를 만듭니다.<br/>같은 받는 곳이라도 중간에 다른 행이 끼면 오더가 나뉘니, 업로드 전에 **받는 곳 → 날짜 순으로 정렬**합니다.

| 유형 | 같은 오더로 묶이는 조건 (연속된 행) |
|---|---|
| **B2B** (스토어 코드) | Shipping Account Code + Shipping request Date + Shipping Sloc Code |
| **B2C** (BP 코드) | Client Name + Address + Shipping request Date |

### 업로드 결과 메시지

업로드 후 화면에 뜨는 메시지별로 할 일입니다.

| 화면 메시지 | 의미 | 할 일 |
|---|---|---|
| `N row(s) uploaded.` | 전체 등록과 Maersk 전송 완료 | 파일 행 수와 N이 같은지 확인 |
| `504` / 응답 없음 | 화면 대기 시간만 끝났고, 서버는 끝까지 등록함 | 다시 올리지 말고, 몇 분 뒤 Registration Date = 오늘로 조회 |
| `Row N : … Nothing has been uploaded.` | 사전 검사에서 걸려 아무것도 등록되지 않음 | N행을 고쳐 다시 업로드 |
| `File Type Mismatch at column N` | 헤더 이름이 양식과 다름 | Download Format 양식 사용 |
| 그 밖의 오류 | 아래 **중간 오류** | IT에 문의 |

**중간 오류**는 `Nothing has been uploaded` 없이 뜨는 아래 메시지입니다.

| 화면 메시지 | 원인 |
|---|---|
| `The shipping store is out of stock.` | 출고 창고 로케이션 재고 부족 |
| `Not found product.` | 없는 품번 |
| `Not found warehouse. …` | Shipping Sloc Code가 그 브랜드 창고에 없음 |
| `Not Found! (코드)` | Shipping Account Code가 스토어도 BP도 아님 |
| `please check Delivery Type` | Delivery Type이 L1~L5가 아님 |

<div className="blockquote-warning">

> 중간 오류가 나면 IPOS에는 아무것도 남지 않지만, <mark>**오류 행보다 앞에 있던 오더는 이미 Maersk로 전송됐을 수 있습니다.**</mark><br/>고친 파일을 그대로 다시 올리면 같은 출고가 두 번 들어갈 수 있으니, 다시 올리기 전에 IT에 메시지와 파일을 공유합니다.

</div>

## 2. Transfer (재고 이동)

스토어가 관련된 이동은 요청 → 등록 → 입고 확정 순서로 진행합니다.

<ProcessFlow
  steps={[
    {no: '1', title: 'Transfer Request', desc: ['보내는 스토어 · 품목 · 요청 수량 입력', '• 재고 변화 없음'], statuses: [
      {k: '처리 주체', v: '받는 스토어'},
      {k: 'Status', v: 'READY'},
    ]},
    {no: '2', title: 'Transfer Registration', desc: ['실제 출고 수량 · 배송 정보 저장', '• 보내는 곳 재고 즉시 차감'], statuses: [
      {k: '처리 주체', v: '보내는 스토어'},
      {k: 'Status', v: ['READY', 'REGISTRATION']},
    ]},
    {no: '3', title: 'Transfer In', desc: ['실물 수령 후 Confirm', '• 받는 곳 재고 증가'], statuses: [
      {k: '처리 주체', v: '받는 스토어'},
      {k: 'Status', v: ['REGISTRATION', 'CONFIRM']},
    ]},
  ]}
/>

- 진행 상태는 <span className="path-badge">Transfer Status</span>에서 조회만 합니다. 처리 버튼은 없습니다.

### 꼭 지킬 것

- **스토어 → 다른 스토어는 Transfer Request부터 시작합니다.** 요청 없이 Registration부터 하면 받는 스토어가 모르는 이동이 생깁니다.
- **반품은 받는 로케이션을 `1130` QUALITY로 고릅니다.** Transfer Registration 화면은 다른 로케이션을 막지 않고, 잘못 등록하면 되돌릴 수 없습니다.
- **Registration은 저장 후 취소할 수 없습니다.** 받는 곳 · 로케이션 · 수량을 확인하고 Save를 누릅니다. 출고 수량은 요청 수량보다 많을 수 없습니다.
- **Transfer In은 부분 입고가 없고, Confirm을 누르면 확인 창 없이 바로 확정됩니다.** 실물 수량이 다르면 확정 전에 문의합니다.
- **Method of Transfer가 Package면** Shipping Company와 Tracking No.를 함께 입력합니다.

<div className="blockquote-gray">

> **Transfer Route** (HQ/RT · STORE/RT · HQShipment · ReturnInbound)는 이동 방향과 맞는지 검사하지 않습니다.<br/>재고와 Maersk 처리는 보내는 · 받는 로케이션으로 정해지므로 로케이션을 가장 꼼꼼히 확인합니다.

</div>

### 엑셀로 여러 건 등록 (Stock transfer batch Registration)

배치 화면의 **Format**으로 양식을 받아 **Import**로 올립니다.<br/>요청 단계 없이 바로 REGISTRATION으로 등록되어, 보내는 곳 재고가 즉시 빠집니다.

- 1행 헤더, 2행부터 데이터입니다. 헤더는 대소문자까지 양식과 같아야 합니다.
- 헤더 순서 (A~J열) : `movementRoute` `shippingPlnt` `shippingSloc` `receivingPlnt` `receivingSloc` `trackingNo` `sapCode` `shippingQty` `shippingMethod` `shippingCompany`
- 연속된 행 중 **보내는 곳 · 받는 곳(Plant + Sloc 4개 값)이 같은 행이 이동 1건**이 됩니다.
- 한 행이라도 오류면 파일 전체가 등록되지 않습니다. 메시지의 Row 번호를 고쳐 다시 올립니다.

| 열 | 설명 | 필수 여부 | 비고 |
|---|---|---|---|
| **movementRoute** | 이동 경로 | **필수** | 화면 표기대로 입력 : `HQ/RT` `STORE/RT` `HQShipment` `ReturnInbound` |
| **shippingPlnt** · **shippingSloc** | 보내는 곳 코드 · 로케이션 | **필수** | |
| **receivingPlnt** · **receivingSloc** | 받는 곳 코드 · 로케이션 | **필수** | 반품이면 `1130` |
| **trackingNo** | 송장 번호 | 선택 | |
| **sapCode** | 품번 | **필수** | 같은 이동 건 안에 같은 품번 두 줄 불가 |
| **shippingQty** | 출고 수량 | **필수** | 1 이상 정수, 보내는 로케이션 재고 이하 |
| **shippingMethod** · **shippingCompany** | 배송 방법 · 배송사 | 선택 | |

### 자주 나는 오류

엑셀 배치 등록과 Transfer 화면에서 자주 뜨는 메시지입니다.

| 화면 메시지 | 의미 · 할 일 |
|---|---|
| `For returns, you must choose the QUALITY Sloc.` | 반품은 받는 로케이션을 `1130`으로 변경 |
| `Moving between stores requires a request.` | 스토어 간 이동은 엑셀이 아니라 Transfer Request로 |
| `Online stores cannot be moved in stock.` | 온라인 스토어 재고는 물류 창고와만 주고받음 |
| `The shipping store is out of stock.`<br/>`The shipment quantity is higher than the inventory quantity.` | 보내는 로케이션 재고보다 수량이 많음 |
| `Quantity must be greater than zero.` | 수량이 0 또는 빈 칸, 1 이상으로 입력 |
| `The same item appears twice in one movement.` | 같은 이동 건 안의 중복 품번을 한 줄로 |
| `please check the movement route.` | movementRoute를 HQ/RT 같은 화면 표기로 |
| `Please check the movement status.` | 이미 다른 사람이 처리한 건, Transfer Status에서 상태 확인 |
| `File Type Mismatch.` | 헤더가 양식과 다름, Format 양식 사용 |

<div className="blockquote-gray">

> **Transfer Setting**의 Availability(Y/N)는 바꾸는 즉시 저장되고, N이면 그 로케이션이 모든 선택 목록에서 사라집니다.<br/>권한이 있어도 담당자 외에는 바꾸지 않습니다.

</div>

</div>

## 3. 잘못 등록했을 때

IPOS 화면에는 오더 · 이동을 삭제하는 기능이 없습니다.<br/>아래 표에서 직접 할 수 있는 것을 먼저 하고, 나머지는 **BO_Issue Request (JP)** 로 요청합니다.

| 상황 | 직접 할 수 있는 것 |
|---|---|
| **Transfer 요청(READY) 취소** | Transfer Registration에서 그 건을 열어 모든 출고 수량을 0으로 저장 → `closed with a quantity of 0`이 뜨면 종료 |
| **Transfer 등록(REGISTRATION) 이후** | 없음. 받는 쪽이 Transfer In을 확정하기 전에 Transfer No.로 요청 |
| **반품을 다른 로케이션으로 등록** | 없음. Maersk 반품입고지시가 이미 나갔으니 바로 요청 |
| **Order 업로드 오류 · 중복** | 없음. 다시 올리지 말고 요청 (물류 창고 출고 전이어야 되돌리기 쉬움) |

- 요청할 때 적을 것
  - Order No. 또는 Transfer No. (범위면 첫 번호 · 끝 번호 · 건수)
  - 무엇이 잘못됐는지 (수량, 받는 곳, 로케이션, 중복 등록 등)
  - 올린 엑셀 파일과 화면 메시지 캡처

## 📋 수정 이력

| 수정일자 | 내용 | 수정자 |
|---|---|---|
| 2026-12-01 | JP 최초 작성 (IPOS 코드 기준, 텍스트) | Wooju(Landa) |
