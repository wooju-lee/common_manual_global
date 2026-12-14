---
slug: /lms/rx-order-review/rx-prescription-approval
sidebar_label: Rx Prescription Review (처방 조회 및 승인 / 반려)
sidebar_position: 2
author: Wooju(Landa)
created: "2026-04-27"
updated: "2026-12-10"
countries: [us]
---

import AnnotatedImage from '@site/src/components/AnnotatedImage';

# 📍 Rx Prescription Review (처방 조회 및 승인 / 반려)

> 스토어 또는 온라인에서 접수된 RX 처방 정보를 검토하고, 작업 가능 여부에 따라 승인 또는 반려 처리하는 방법을 안내합니다.
>
> 경로 : <span className="path-badge">BO > RX Prescription Review</span>

## 1. 리스트 조회 조건

처방 정보 입력이 끝나 **`Request`로 전환된 이후의 RX 주문**이 모두 조회됩니다.<br/>
처방 정보가 아직 없는 주문(`UnReady`)은 노출되지 않습니다.

- 상태별로 보려면 **Review status** 필터에서 `Request` · `Confirm` · `Reject` · `Canceled` 중 선택합니다.
- 검토가 필요한 주문은 `Request` 상태입니다.

| 채널 | `Request` 전환 시점 |
|---|---|
| **Offline** | 스토어에서 필수 정보 저장이 완료된 시점 |
| **Online** | `Shipment` 정보가 수신된 시점 |

<AnnotatedImage
  maxWidth="720px"
  src={require('./img/rx-prescription-review-us-01.png').default}
  alt="Rx Prescription Review 목록 — Review status 필터, 상태별 건수, Review status 컬럼"
  boxes={[
    {x: 1.5, y: 24.3, w: 24.8, h: 4.5},
    {x: 1.5, y: 48.2, w: 96.5, h: 9.4},
    {x: 50.1, y: 66.3, w: 7.5, h: 33.7},
  ]}
/>

---

## 2. 승인 (Confirm)

처방 정보를 확인한 후, 작업이 가능하다고 판단되면 **Confirm** 처리합니다.<br/>
처방 정보가 누락되었거나 잘못된 경우, 반려하지 않고 상세 화면에서 직접 수정한 뒤 **Save** → **Confirm** 할 수 있습니다.

- 수정은 `Request` 상태에서만 가능합니다.
- 수정 가능한 정보
  - 처방값(SPH · CYL · AXIS · OC · PD), Patient · Prescriber 정보, 처방 발급일 · 만료일
  - 처방전 파일 추가 · 삭제
  - 구매자 · 수령인 정보, 수령 방법 · 배송 주소, 렌즈 매핑 상품 (Offline 주문만)
- 고객 서명과 약관 동의(Rx Terms · HIPAA)는 수정할 수 없습니다.
- 멤버십 처방전을 불러온 경우, 불러온 값은 수정할 수 없습니다.

<div className="blockquote-gray">

> **Confirm · Reject 버튼은 아래 조건을 모두 충족해야 활성화됩니다.**
> - 승인 권한이 있는 계정
> - `Request` 상태
> - 처방전 OCR(이미지 자동 인식) 처리 완료
> - 필수 정보 입력 완료
>   - 처방값(양안 SPH · CYL · AXIS), 처방 만료일, PD
>   - 구매자 · 수령인 이름, 전화번호, 이메일
>   - Patient 이름 · 생년월일, Prescriber 이름 · 면허 번호 · 주소
>   - 처방전 파일 1개 이상, 렌즈별 매핑 상품
>   - 배송 주소 (B2C 배송인 경우)
>   - 고객 서명, Rx Terms · HIPAA 동의 (Offline 주문인 경우)

</div>

<AnnotatedImage
  maxWidth="720px"
  src={require('./img/rx-prescription-review-us-02.png').default}
  alt="Rx Prescription Review 상세 — 검토 요청 안내, 하단 Reject / Confirm 버튼"
  boxes={[
    {x: 3.1, y: 16.3, w: 80.8, h: 6.8},
    {x: 81.5, y: 95.6, w: 10.8, h: 3.1},
  ]}
/>

| 항목 | 내용 |
|---|---|
| **승인 후 상태** | <span className="path-badge">RX Work Management</span>에서 `Pending`(작업 대기) 상태로 확인 가능 |
| **Offline** | 설정된 멤버십 기준으로 주문 정보를 Admin에 전송합니다 `→ ADM` |
| **Online** | OMS로 승인 결과를 전송합니다 `→ OMS` |

:::tip 운영 참고
- **Optician이 있는 스토어** : 스토어에서 직접 Confirm 처리가 가능합니다.
- **Optician이 없는 스토어** : US 법인 Lab에서 검토 및 처리합니다.
:::

---

## 3. 반려 (Reject)

<AnnotatedImage
  maxWidth="420px"
  src={require('./img/rx-prescription-review-us-03.png').default}
  alt="Reject 팝업 — 반려 사유 선택"
  boxes={[
    {x: 4.9, y: 41.8, w: 90.0, h: 15.8},
  ]}
/>

작업이 불가하다고 판단되면 **Reject** 처리합니다.<br/>
반려하면 해당 RX 주문은 **취소** 처리됩니다.

- 반려 사유를 선택해야 **Reject** 버튼이 활성화됩니다.

| 항목 | 내용 |
|---|---|
| **Offline** | Shopify에 주문 취소를 요청합니다 `→ Shopify`<br/>• 이미 출고(fulfilled)된 주문은 취소 대신 환불로 처리됩니다<br/>• BO 주문은 Shopify 취소 결과를 받아 취소됩니다 |
| **Online** | OMS로 반려 결과와 반려 사유를 전송합니다 `→ OMS`<br/>• 환불은 OMS에서 처리됩니다 |

---

## 4. 자사몰(GM Admin) 멤버십 전송 시점 (Offline)

오프라인 RX 주문은 <mark>**주문 생성(POS 결제) 시점이 아니라, 이 메뉴에서 Confirm한 시점에 처음**</mark> 자사몰(GM Admin)로 전송됩니다.<br/>
이후 시리얼 카드 출력 · 취소 · 반품 시점에 추가로 전송됩니다.

| 시점 | 전송 여부 | 전송 내용 |
|---|---|---|
| **주문 생성** (POS 결제) | 전송 안 함 | — |
| **Confirm** (처방 검토 승인) | **최초 전송** | 주문 정보 + 멤버십(고객 ID · 국적) + 처방 · 배송 정보 |
| **Reject** | 전송 안 함 | — |
| **시리얼 카드 출력** | 재전송 | Confirm 전송 내용 + 시리얼 번호 |
| **작업 중 취소** (Rx Work Management) | 전송 | 같은 주문을 환불로 전송 |
| **반품** | 전송 | 반품 매출 전송 |

<div className="blockquote-gray">

> 젠틀몬스터 브랜드 주문만 전송되며, 온라인 RX 주문은 대상이 아닙니다.<br/>
> 멤버십이 연결되지 않은 주문은 멤버십 정보(고객 ID · 국적) 없이 전송됩니다.<br/>
> 전송이 누락된 경우 시스템 Operation 채널(Slack)을 통해 IT팀에 재전송을 요청해 주세요.

</div>

---

## 📋 수정 이력

| 수정일자 | 내용 | 수정자 |
|---|---|---|
| 2026-04-27 | 최초 작성 | Wooju(Landa) |
| 2026-11-03 | 자사몰(GM Admin) 멤버십 전송 시점 (Offline) 추가 | Wooju(Landa) |
| 2026-12-04 | 조회 대상 상태 및 반려 시 Shopify · OMS 처리 기준 정정 | Wooju(Landa) |
| 2026-12-10 | Confirm 전 처방 정보 수정 및 Confirm · Reject 활성 조건 추가 | Wooju(Landa) |
