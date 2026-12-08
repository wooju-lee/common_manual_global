---
sidebar_label: Order · Transfer Guide (오더 · 재고 이동 등록)
sidebar_position: 2
author: Wooju(Landa)
created: "2026-12-01"
updated: "2026-12-08"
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
| **물류 창고 → 스토어 · 거래처 · 고객** | **Order Management** › Import | 엑셀로 출고 지시<br/>👉 아래 **1. Order 업로드** |
| **스토어 → 다른 스토어** | ① **Transfer Request**<br/>② **Transfer Registration**<br/>③ **Transfer In** | ① 받는 스토어가 요청<br/>② 보내는 스토어가 출고 등록<br/>③ 받는 스토어가 입고 확정<br/>👉 아래 **2. Transfer** |
| **스토어 → 물류 창고 (반품)** | **Return Management** › Import (권장)<br/>또는 **Transfer Registration** | 받는 로케이션은 <mark>**`1130` QUALITY**</mark><br/>• Import : 자동 지정<br/>• Transfer Registration : 직접 선택 |
| **같은 스토어 안 로케이션** | **Transfer Registration** | 등록하면 입고까지 자동 처리 |
| **로케이션 이동 여러 건** | **Stock transfer batch Registration** › Import | 엑셀로 한 번에 등록 (스토어 → 다른 스토어는 불가) |

- 반품은 등록 즉시 Maersk로 반품입고지시가 전송되고, 입고 확정은 물류 창고(Maersk)가 합니다.

**물류 창고 로케이션 (GM · TB 공통)**

| 로케이션 | 의미 | 쓰는 곳 |
|---|---|---|
| `1110` AVAILABLE | 가용 창고 | Order 출고의 기본 로케이션 |
| `1120` DAMAGE | 불량 창고 | 오더 · 반품에 쓰지 않음 |
| `1130` QUALITY | 반품 검수 대기 | 스토어 → 물류 창고 반품을 받는 로케이션 |
| `1140` PS | PS 창고 | PS 재고를 스토어로 출고할 때만 Order 엑셀 Q열에 입력 |

<div className="spaced-sections">

## 1. Order 업로드 (물류 창고 → 스토어 · 거래처 · 고객)

<ProcessFlow
  steps={[
    {no: '1', title: '양식 받기', desc: ['Order Management → Import', '→ Download Format'], statuses: [
      {k: '처리 주체', v: '운영자'},
    ]},
    {no: '2', title: '엑셀 작성', desc: ['3행부터 입력', '• 같은 오더로 보낼 행은 붙여서 정렬'], statuses: [
      {k: '처리 주체', v: '운영자'},
    ]},
    {no: '3', title: 'Upload', desc: ['오더마다 Maersk로 출고지시 즉시 전송', '• 결과 메시지 확인'], statuses: [
      {k: '처리 주체', v: '운영자 → 자동'},
    ]},
    {no: '4', title: '출고', desc: '물류 창고가 출고하면 목록의 WMS Shipping Date가 채워짐', statuses: [
      {k: '처리 주체', v: 'Maersk'},
    ]},
  ]}
/>

### 엑셀 작성

1행 헤더 · 2행 설명은 그대로 두고 <mark>**3행부터**</mark> 입력합니다. 양식은 GM · TB 공통입니다.<br/>스토어로 보내면 B2B(`N`), 거래처 · 고객에게 보내면 B2C(`E`)입니다.

| 열 | 헤더 | 입력 값 (예) | 스토어 (B2B) | 거래처 · 고객 (B2C) |
|:---:|---|---|:---:|:---:|
| A | Shipping request Date | 출고 요청일 `20261208` (텍스트 서식) | **필수** | **필수** |
| B | Client Name | 받는 사람 · 거래처 이름 | 선택 | **필수** |
| C | Order Reason | 출고 사유 코드 (B2B · B2C 사유가 다름) | **필수** | **필수** |
| D | Delivery Type | `L1` 퀵 · `L2` 택배 · `L3` 행낭 · `L4` 수출 · `L5` 당일배송 | **필수** | **필수** |
| E | Item Code | 품번 | **필수** | **필수** |
| F | Request Shipping Qty | 수량 | **필수** | **필수** |
| G | Shipping Account Code | 받는 곳 코드 (스토어 `JP1001` · 거래처 BP 코드) | **필수** | **필수** |
| H~M | Region ~ Contact2 | 주소 · 연락처 (일본어 입력 가능) | 비움 | **필수** |
| N | Remarks | 비고 (Maersk로 전달) | 선택 | 선택 |
| O | DocType | 오더 유형 | `N` | `E` |
| P | Sloc Code | 받는 스토어 로케이션 (비우면 첫 번째 로케이션) | 선택 | 비움 |
| Q | Shipping Sloc Code | 내보내는 창고 로케이션 (비우면 `1110`) | PS 재고만 `1140` | 비움 |

### 꼭 지킬 것

- **중간에 빈 행을 두지 않습니다.** 빈 행 아래에 데이터가 남아 있으면 업로드 전체가 거부됩니다.
- **같은 오더로 보낼 행은 붙여서 정렬합니다.** 바로 윗행과 받는 곳 · 날짜 · Q열이 모두 같으면 한 오더, 하나라도 다르면 새 오더가 됩니다. (B2C는 이름 · 주소 · 날짜)
- **PS 재고를 보낼 때만 Q열에 `1140`을 넣습니다.** 같은 스토어 · 날짜라도 `1110` 행과 `1140` 행은 다른 오더가 되니 따로 모아 둡니다.
- **`504`가 떠도 다시 올리지 않습니다.** 서버는 끝까지 등록하니 몇 분 뒤 Registration Date = 오늘로 조회합니다.
- **등록한 오더는 IPOS에서 취소 · 삭제할 수 없습니다.** 잘못 올렸으면 다시 올리지 말고 👉 **3. 잘못 등록했을 때**를 봅니다.

### 업로드 결과 메시지

| 화면 메시지 | 할 일 |
|---|---|
| `N row(s) uploaded.` | 완료. 파일 행 수와 N이 같은지 확인 |
| `Row N : … Nothing has been uploaded.` | 아무것도 등록되지 않음. N행을 고쳐 다시 업로드 |
| `File Type Mismatch at column N` | Download Format 양식으로 다시 작성 |
| `504` / 응답 없음 | 다시 올리지 말고 몇 분 뒤 조회 |
| 그 밖의 메시지<br/>(`out of stock` · `Not found …` 등) | 앞쪽 오더는 이미 Maersk로 전송됐을 수 있음<br/><mark>**다시 올리지 말고**</mark> 메시지 · 파일을 IT에 공유 |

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
| 2026-12-08 | Order 업로드 간소화 (`1140` PS 출고 운영 반영, GM · TB 공통 양식) | Wooju(Landa) |
