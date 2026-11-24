---
slug: /pos/pos-pickup
source_hash: "fbda126cee"
sidebar_label: Store Pickup
sidebar_position: 8
author: Wooju(Landa)
created: "2026-04-21"
updated: "2026-11-24"
countries: [us]
---

# 📍 Store Pickup

> Use this menu to look up store pickup orders placed online and to process pickup, cancellation, and returns.
>
> Path : <span className="path-badge">IIC BO > POS > Store Pickup List</span>

## 👉 Online store pickup status flow

After the outbound instruction is completed in SCM and the goods arrive at the store, the order proceeds as follows.

> **Store inbound** → **Customer notification email sent (sent 1 day before when .com inbound is completed)** → **Customer visits and pickup is completed**

| Step | Status | Description |
|:---:|---|---|
| 1 | **Waiting for Arrival** | Initial status of a pickup order. The customer can cancel it. |
| 2 | **Pickup Available** | Inbound to the store is completed and the order can be handed over to the customer. It can be cancelled by the customer or in the POS. |
| 3 | **Completed** | The customer has picked up the order (closed). |

---

## 1. Look Up Online Orders by QR

When a customer places an online order with store pickup, a **QR** is created for looking up the order.

- Scan the QR to look up the order in the store.

## 2. Online : Store Pickup Inbound Completion (Stock Update)

Online stock is shipped to the store on the 'outbound date' set to match the pickup date.

> 1. When the goods arrive at the store, **check the quantity** and process **Inbound Confirm** to update the stock.
> 2. The updated stock is received into the pickup store's **`1050 / OMNI`** location.

Menus where you can check this : <span className="path-badge">Inventory > Inbound</span> · <span className="path-badge">Inventory > Inventory List</span> · <span className="path-badge">Inventory > Inventory Ledger</span>

## 3. Customer Notification and Pickup Processing

Once inbound is completed, an **inbound completion email** is sent to the customer automatically.

| Status | Description |
|---|---|
| **Waiting for Arrival** | Not yet received at the store |
| **Pickup Available** | Inbound completed → can be handed over to the customer |

- The customer may not pick up on the pickup date; they visit and pick up after receiving the notification email.
- You can process the **handover to the customer** on the detail screen.
- When handed over, the stock is deducted from the `1050 / OMNI` location.

## 4. Auto-Cancellation Rules

<div className="blockquote-warning">

> If the customer does not pick up within a set period, the order is **cancelled automatically**.

</div>

| Case | Auto-cancellation time |
|---|---|
| **Normal inbound** | Cancelled automatically at **00:00 on day 15, after 14 days** from the pickup date |
| **Delayed inbound (exception)** | Cancelled automatically at **00:00 on day 16, after +15 days** from the inbound date |

- <mark>Why the exception case counts +15 days: the next-day pickup notice is sent on the evening of the inbound date, so that day is not meaningful to the customer and **+1 day is added**.</mark>

## 5. Cancellation

You can cancel an order in **Waiting for Arrival** or **Pickup Available** status.

> 1. Select the **cancellation reason**.
> 2. Cancelling does not move the stock automatically. Stock that has arrived at the store **remains in the `1050 / OMNI`** location.

### Post-cancellation stock handling

In the cancelled orders tab, select the products and click **Change Stock** to decide where the stock goes.

| Button | Stock movement |
|---|---|
| **Store Sales** | Moved right away from `1050 / OMNI` → **`1000 / SALES`** (assigned to store stock) |
| **Return W.H** | Stays in `1050 / OMNI` → register an outbound to the online warehouse with **Outbound Registration** |

- <mark>**Only stock that has arrived at the store**</mark> can be handled, and the handling cannot be changed once set.
- The selected handling is shown in the `Stock Disposition` column.

For stock set to **Return W.H**, select the receiving store and location in **Outbound Registration** to register the outbound.
- The from location is set to `1050 / OMNI` automatically.
- The registered outbound number is shown in the `Outbound I/V No.(TO)` column.

## 6. Returns

The store can process returns for completed store pickup orders or regular online orders.

<div className="blockquote-warning">

> A return can be processed only after the **return to the store is requested online on .com** and a **return QR** is issued.

</div>

### Return steps

> 1. Click the **Return Processing** button on the pickup orders tab.
> 2. **Scan the return QR** to look up the products and quantities requested on .com.
> 3. Select a **grading** (Grade) for each product. For intelligent eyewear, also enter the serial.
> 4. When you confirm, the stock is received right away based on the grading, and a **refund request** is made.

- You can confirm only after selecting a grading for every product.
- The return reason is set when the return is requested on .com, so it is not selected in the store.

### Stock by grading

Returned stock does not go through the Omni location. It is <mark>**received right away into the following location of the store that processed the return**</mark>.

| Grading | Location |
|---|---|
| **Sellable** | `1000 / SALES` |
| **Resellable** | `1000 / SALES` |
| **Dispose** | `1030` |

- The returned orders tab is view only, showing processed returns and their `Grade`. There is no stock movement after the return.

---

<div className="qna-section">

## ❓ FAQ

> **Q. The customer did not come on the pickup date.**
>
> A. The order stays in Pickup Available status for up to <u>14 days</u> from the pickup date.
>
> It is cancelled automatically at 00:00 on day 15. After cancellation, handle the stock.

> **Q. What happens to the stock after cancellation?**
>
> A. Cancelled stock <u>remains in the `1050 / OMNI` location</u>.
>
> In the cancelled orders tab, use Change Stock to choose **Store Sales** (assign to store) or **Return W.H** (return to online).

> **Q. Can I process a return without a return QR?**
>
> A. No. You must have the return QR issued after the <u>return is requested online on .com</u>.

> **Q. Can returned stock be used as store stock right away?**
>
> A. If you select <u>Sellable or Resellable</u> when processing the return, it is received right away into the `1000 / SALES` location and can be used as store stock.
>
> If you select Dispose, it is received into the `1030` location.

</div>

---

## 📋 Revision history

| Date | Changes | Editor |
|---|---|---|
| 2026-11-24 | Corrected cancel and return stock locations based on code | Wooju(Landa) |
| 2026-04-21 | Initial version | Wooju(Landa) |
