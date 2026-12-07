---
sidebar_label: AC Card Printer Setup (시리얼 카드 출력 프린터 세팅)
sidebar_position: 2
author: Wooju(Landa)
created: "2026-04-21"
updated: "2026-12-07"
countries: [us]
---

# 📍 AC Card Printer Setup (시리얼 카드 출력 프린터 세팅)

> AC Card 출력을 위한 프린터 드라이버 설치 가이드 입니다.

<div className="blockquote-warning">

> **인증서 교체 필요 (2026-12)** : 기존 QZ Tray 인증서가 **2026-12-07 오후 10시경 (미국 서부 PT) / 12-08 오전 1시경 (동부 ET)** 만료됩니다.<br/>이미 프린터 세팅을 마친 매장은 **[4. QZ Tray 인증서 교체](#4-qz-tray-인증서-교체-기존-매장)** 절차로 새 인증서를 등록해 주세요.

</div>

---

## 1. 프린터 Driver 설치

| Step | 내용 |
|:---:|---|
| **a** | PC와 프린터를 연결하고 **프린터 전원을 확인**합니다 |
| **b** | 프린터 기종 / PC OS에 맞는 드라이버를 다운로드 및 설치합니다 |
| | ⅰ. `DDInstall` |
| | ⅱ. Local USB Port |
| **c** | 드라이버 다운로드: https://www.idp-corp.com/index_kor/bbs/board.php?bo_table=s4_1 |
| **d** | 설치 후 **PC를 재시작**합니다 |

---

## 2. QZ Tray 설치

> **Step a.** https://qz.io/download/ 에 접속하여 **Direct Download** 버튼을 클릭합니다.

![QZ Tray 다운로드 페이지](./img/1.png)

---

> **Step b.** 설치 마법사가 실행되면 **Next >** 를 클릭합니다.

![QZ Tray Setup - Welcome](./img/2.png)

---

> **Step c.** 설치 경로를 확인한 후 **Install** 을 클릭합니다.

![QZ Tray Setup - Install Location](./img/3.png)

---

> **Step d.** 설치가 완료되면 **Close** 를 클릭합니다.

![QZ Tray Setup - Complete](./img/4.png)

---

## 3. QZ Tray .pem 파일 세팅

`qz-certificate-2036.pem` 파일을 QZ Tray Site Manager에 등록하는 과정입니다.

> 📎 <a href="/qz-certificate-2036.pem" download>qz-certificate-2036.pem 다운로드</a>

---

> **Step a.** 작업표시줄 우측 하단에서 **QZ Tray 아이콘**이 실행 중인지 확인합니다.

![QZ Tray 트레이 아이콘 확인](./img/5.png)

---

> **Step b.** QZ Tray 아이콘을 우클릭한 뒤 **Advanced → Site Manager...** 를 선택합니다.

![Advanced > Site Manager 메뉴](./img/6-1.png)

---

> **Step c.** Site Manager 창에서 **`+` 아이콘**을 클릭합니다.

![Site Manager - + 아이콘 클릭](./img/7.png)

---

> **Step d.** **Browse...** 를 클릭합니다.

![Browse 버튼 클릭](./img/8.png)

---

> **Step e.** 다운로드 폴더에서 `qz-certificate-2036.pem` 파일을 선택한 후 **열기(O)** 를 클릭합니다.

![pem 파일 선택 후 열기](./img/9.png)

---

> **Step f.** **Allowed** 탭에 `iic (iic-bo)` 인증서가 등록된 것을 확인한 후 **Close** 를 클릭합니다.

![인증서 등록 완료 확인](./img/10.png)

---

> **Step g.** 설정을 적용하기 위해 **PC를 재부팅**합니다.

## 4. QZ Tray 인증서 교체 (기존 매장)

이미 프린터 세팅을 마친 매장에서 **기존 인증서를 삭제하고 새 인증서를 등록**하는 과정입니다.<br/>드라이버와 QZ Tray는 다시 설치하지 않습니다.

| 구분 | 내용 |
|---|---|
| **왜 하나요?** | 기존 인증서의 유효기간(1년)이 끝나기 때문입니다 |
| **언제까지?** | **2026-12-07 오후 10시경 (미국 서부 PT) / 12-08 오전 1시경 (동부 ET)** 전까지 |
| **안 하면?** | AC Card 출력은 되지만, 출력할 때마다 **허용(Allow) 팝업**이 뜰 수 있습니다 |
| **새 인증서** | `qz-certificate-2036.pem` (유효기간 10년) |

> 📎 <a href="/qz-certificate-2036.pem" download>qz-certificate-2036.pem 다운로드</a>

| Step | 내용 |
|:---:|---|
| **a** | 위 링크에서 **새 인증서 파일**을 다운로드합니다 |
| **b** | 작업표시줄의 QZ Tray 아이콘을 우클릭한 뒤 **Advanced → Site Manager...** 를 선택합니다<br/>![Advanced > Site Manager 메뉴](./img/qz-site-manager-menu.png) |
| **c** | **기존 인증서를 삭제합니다**<br/>• **Allowed** 탭에서 `iic (iic-bo)` 를 선택해 아래 **Valid To** 가 `2026-12-08` 인지 확인합니다<br/>• 빨간 **`−` 아이콘**을 클릭해 삭제합니다<br/>![기존 인증서 삭제 - Valid To 확인 후 − 클릭](./img/qz-site-manager-delete.png) |
| **d** | **새 인증서를 등록합니다**<br/>• **`+` 아이콘 → Browse...** 를 클릭합니다<br/>• `qz-certificate-2036.pem` 파일을 선택해 **열기(O)** 를 클릭합니다 |
| **e** | **Allowed** 탭에 `iic (iic-bo)` **1개만** 있고, **Valid To** 가 `2036-12-04` 인지 확인한 뒤 **Close** 를 클릭합니다 |
| **f** | **PC를 재부팅**한 뒤 AC Card를 한 장 출력해 팝업 없이 출력되는지 확인합니다 |

- 등록 화면은 👉 **[3. QZ Tray .pem 파일 세팅](#3-qz-tray-pem-파일-세팅)** 의 Step b ~ f와 같습니다.
- 재부팅 후에도 출력할 때 허용 팝업이 계속 뜨면 본사 담당자에게 문의합니다.


## 📋 수정 이력

| 수정일자 | 내용 | 수정자 |
|---|---|---|
| 2026-04-21 | 최초 작성 | Wooju(Landa) |
| 2026-12-07 | QZ Tray 인증서 교체(10년) 안내 추가 | Wooju(Landa) |
