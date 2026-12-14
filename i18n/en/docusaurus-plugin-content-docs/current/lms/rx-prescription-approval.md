---
slug: /lms/rx-order-review/rx-prescription-approval
source_hash: "4b87d354fe"
sidebar_label: Rx Prescription Review
sidebar_position: 2
author: Wooju(Landa)
created: "2026-04-27"
updated: "2026-12-04"
countries: [us]
---

import AnnotatedImage from '@site/src/components/AnnotatedImage';

# 📍 Rx Prescription Review

> This guide explains how to review RX prescription information received from stores or online, and approve or reject it depending on whether the work can be done.
>
> Path : <span className="path-badge">BO > RX Prescription Review</span>

## 1. Search Conditions

This menu shows **all RX orders from the point they change to `Request`** (prescription information entered).<br/>
Orders without prescription information yet (`UnReady`) are not shown.

- To view by status, choose `Request` · `Confirm` · `Reject` · `Canceled` in the **Review status** filter.
- Orders waiting for review are in `Request` status.

| Channel | When it changes to `Request` |
|---|---|
| **Offline** | When the store has finished saving the required information |
| **Online** | When the `Shipment` information is received |

<AnnotatedImage
  maxWidth="720px"
  src={require('@site/docs/lms/img/rx-prescription-review-us-01.png').default}
  alt="Rx Prescription Review list — Review status filter, count by status, Review status column"
  boxes={[
    {x: 1.5, y: 24.3, w: 24.8, h: 4.5},
    {x: 1.5, y: 48.2, w: 96.5, h: 9.4},
    {x: 50.1, y: 66.3, w: 7.5, h: 33.7},
  ]}
/>

---

## 2. Approve (Confirm)

After checking the prescription, click **Confirm** if the work can be done.

<AnnotatedImage
  maxWidth="720px"
  src={require('@site/docs/lms/img/rx-prescription-review-us-02.png').default}
  alt="Rx Prescription Review detail — review request notice, Reject / Confirm buttons at the bottom"
  boxes={[
    {x: 3.1, y: 16.3, w: 80.8, h: 6.8},
    {x: 81.5, y: 95.6, w: 10.8, h: 3.1},
  ]}
/>

| Item | Description |
|---|---|
| **Status after approval** | Shown in `Pending` (waiting for work) status in <span className="path-badge">RX Work Management</span> |
| **Offline** | Sends the order information to Admin based on the selected membership `→ ADM` |
| **Online** | Sends the approval result to OMS `→ OMS` |

---

## 3. Reject

If the work cannot be done, click **Reject**. When rejected, the RX order is **canceled**.

<AnnotatedImage
  maxWidth="420px"
  src={require('@site/docs/lms/img/rx-prescription-review-us-03.png').default}
  alt="Reject popup — select a reject reason"
  boxes={[
    {x: 4.9, y: 41.8, w: 90.0, h: 15.8},
  ]}
/>

- The **Reject** button is enabled only after a reject reason is selected.

| Item | Description |
|---|---|
| **Offline** | Sends an order cancel request to Shopify `→ Shopify`<br/>• Orders already fulfilled are refunded instead of canceled<br/>• The BO order is canceled once Shopify returns the cancel result |
| **Online** | Sends the reject result and reject reason to OMS `→ OMS`<br/>• The refund is processed by OMS |

:::tip Operation note
- **Stores with an optician** : can Confirm orders directly in the store.
- **Stores without an optician** : the US entity's Lab reviews and processes the orders.
:::

---

## 4. When membership is sent to GM Admin (Offline)

Offline RX orders are <mark>**first sent to GM Admin when they are confirmed in this menu, not when the order is created (POS payment)**</mark>.<br/>
They are sent again when the serial card is printed, and when the order is canceled or returned.

| When | Sent | What is sent |
|---|---|---|
| **Order created** (POS payment) | Not sent | — |
| **Confirm** (prescription approved) | **First send** | Order details + membership (customer ID · nationality) + prescription · shipping details |
| **Reject** | Not sent | — |
| **Serial card printed** | Sent again | Confirm data + serial number |
| **Canceled during work** (Rx Work Management) | Sent | The same order, sent as a refund |
| **Return** | Sent | Return sale |

<div className="blockquote-gray">

> Only Gentle Monster brand orders are sent. Online RX orders are not included.<br/>
> Orders without a linked membership are sent without membership details (customer ID · nationality).<br/>
> If a send is missing, ask the IT team to resend it via the system Operation channel (Slack).

</div>

---

## 📋 Revision history

| Date | Changes | Editor |
|---|---|---|
| 2026-04-27 | Initial version | Wooju(Landa) |
| 2026-11-03 | Added when membership is sent to GM Admin (Offline) | Wooju(Landa) |
| 2026-12-04 | Corrected listed statuses and Shopify · OMS handling on reject | Wooju(Landa) |
