---
source_hash: "86ce73a7c4"
sidebar_label: AC Card Printer Setup
sidebar_position: 2
author: Wooju(Landa)
created: "2026-10-03"
updated: "2026-12-07"
countries: [au]
---

# 📍 AC Card Printer Setup

> This guide explains how to install the printer driver for printing AC Cards.
>
> All AU stores use the same printer model, **Smart-51S**.

<div className="blockquote-warning">

> **Certificate replacement required (Dec 2026)** : The current QZ Tray certificate expires on **8 Dec 2026, around 5 PM (Sydney time)**.<br/>Stores that have already set up the printer must register the new certificate by following **[4. Replace the QZ Tray Certificate](#4-replace-the-qz-tray-certificate-existing-stores)**.

</div>

## 1. Install the Printer Driver

| Step | Description |
|:---:|---|
| **a** | Connect the printer to the PC and **check that the printer is powered on**. |
| **b** | Download and install the driver that matches the printer model and PC OS. |
| | ⅰ. `DDInstall` |
| | ⅱ. Local USB Port |
| **c** | Driver download: https://www.idp-corp.com/index_kor/bbs/board.php?bo_table=s4_1 |
| **d** | **Restart the PC** after installation. |

## 2. Install QZ Tray

> **Step a.** Go to https://qz.io/download/ and click **Direct Download**.

![QZ Tray download page](@site/docs/common/img/1.png)

---

> **Step b.** When the setup wizard opens, click **Next >**.

![QZ Tray Setup - Welcome](@site/docs/common/img/2.png)

---

> **Step c.** Check the install location, then click **Install**.

![QZ Tray Setup - Install Location](@site/docs/common/img/3.png)

---

> **Step d.** When installation is complete, click **Close**.

![QZ Tray Setup - Complete](@site/docs/common/img/4.png)

## 3. Set Up the QZ Tray .pem File

This step registers the `qz-certificate-2036.pem` file in the QZ Tray Site Manager.

> 📎 <a href="/qz-certificate-2036.pem" download>Download qz-certificate-2036.pem</a>

---

> **Step a.** Check that the **QZ Tray icon** is running in the bottom-right corner of the taskbar.

![Check the QZ Tray icon in the system tray](@site/docs/common/img/5.png)

---

> **Step b.** Right-click the QZ Tray icon and select **Advanced → Site Manager...**.

![Advanced > Site Manager menu](@site/docs/common/img/6-1.png)

---

> **Step c.** In the Site Manager window, click the **`+` icon**.

![Site Manager - click the + icon](@site/docs/common/img/7.png)

---

> **Step d.** Click **Browse...**.

![Click the Browse button](@site/docs/common/img/8.png)

---

> **Step e.** Select the `qz-certificate-2036.pem` file in your Downloads folder, then click **Open**.

![Select the pem file and click Open](@site/docs/common/img/9.png)

---

> **Step f.** Check that the `iic (iic-bo)` certificate is registered on the **Allowed** tab, then click **Close**.

![Confirm certificate registration](@site/docs/common/img/10.png)

---

> **Step g.** **Restart the PC** to apply the settings.

## 4. Replace the QZ Tray Certificate (Existing Stores)

For stores that have already set up the printer, this step **deletes the old certificate and registers the new one**.<br/>Do not reinstall the driver or QZ Tray.

| Item | Details |
|---|---|
| **Why?** | The current certificate is valid for 1 year and is about to expire |
| **By when?** | Before **8 Dec 2026, around 5 PM (Sydney time)** |
| **If not done?** | AC Cards still print, but an **Allow pop-up** may appear every time you print |
| **New certificate** | `qz-certificate-2036.pem` (valid for 10 years) |

> 📎 <a href="/qz-certificate-2036.pem" download>Download qz-certificate-2036.pem</a>

| Step | Description |
|:---:|---|
| **a** | Download the **new certificate file** from the link above |
| **b** | Right-click the QZ Tray icon on the taskbar and select **Advanced → Site Manager...**<br/>![Advanced > Site Manager menu](@site/docs/common/img/qz-site-manager-menu.png) |
| **c** | **Delete the old certificate**<br/>• On the **Allowed** tab, select `iic (iic-bo)` and check that **Valid To** below is `2026-12-08`<br/>• Click the red **`−` icon** to delete it<br/>![Delete the old certificate - check Valid To, then click −](@site/docs/common/img/qz-site-manager-delete.png) |
| **d** | **Register the new certificate**<br/>• Click the **`+` icon → Browse...**<br/>• Select `qz-certificate-2036.pem`, then click **Open** |
| **e** | Check that the **Allowed** tab has **only one** `iic (iic-bo)` and that **Valid To** is `2036-12-04`, then click **Close** |
| **f** | **Restart the PC**, then print one AC Card to confirm it prints without a pop-up |

- The registration screens are the same as Step b – f in 👉 **[3. Set Up the QZ Tray .pem File](#3-set-up-the-qz-tray-pem-file)**.
- If the Allow pop-up keeps appearing after the restart, contact the HQ contact person.

## 📋 Revision history

| Date | Changes | Editor |
|---|---|---|
| 2026-10-03 | Initial AU version | Wooju(Landa) |
| 2026-12-07 | Added QZ Tray certificate replacement (10-year) guide | Wooju(Landa) |
