# Fricaa Foods — Terms of Service & User Agreement (Outline)

*Drafting outline only — not a finished legal document. Have a BC-licensed lawyer review before publishing, especially the food safety, liability, and payment sections.*

---

## 0. Front Matter

- Effective date: August 6, 2026
- Entity name operating the platform: Fricaa Foods
- Statement that using the site/app/checkout means acceptance of these terms
- Note that these terms incorporate the Privacy Policy by reference
- Governing law: Province of British Columbia, Canada; venue for disputes

---

## 1. Definitions

- **"Platform"** — the Fricaa Foods website, app, and related services
- **"Customer"** — anyone who places an order
- **"Cook" / "Vendor"** — independent community cooks who list dishes and fulfill orders through the marketplace. Fricaa Foods has no kitchen of its own and does not prepare or sell food directly — all food is prepared and sold by Cooks.
- **"Driver"** — independent delivery personnel (friends/family, hired drivers, or later a formal driver network)
- **"Order"** — a completed, paid transaction
- **"Content"** — dish listings, photos, reviews, descriptions

---

## 2. Who Can Use the Platform

- Minimum age requirement: users must be **18 years of age or older** to place an order or use the Platform. Confirmed by agreeing to these Terms at checkout (or when applying as a Cook or Driver)
- Accurate account information requirement, including accurate date of birth for age verification purposes
- One account per person; account security responsibilities
- Right to suspend/terminate accounts for violations

---

## 3. The Marketplace Model — What Fricaa Is and Isn't

This section should plainly set expectations, since it affects liability throughout:

- **Fricaa Foods operates no kitchen of its own.** Fricaa is solely a marketplace connecting independent Cooks with Customers — Fricaa is a technology and payment facilitator, not a food seller
- The Cook is the seller of record on every order; Fricaa is not a party to the sale of food itself
- Clarify that Fricaa is not the food preparer and disclaims responsibility for food quality/safety to the extent legally permitted, while still requiring Cooks to meet certification/licensing standards (Section 6)
- Clarify delivery is **not** performed by a licensed third-party logistics company (no DoorDash/Uber Eats integration) — delivery is via Dex, informal drivers, or hired drivers, each with different liability implications

---

## 4. Customer Terms

### 4.1 Placing Orders
- Order acceptance, order confirmation, right to refuse/cancel an order (e.g. cook unavailable, item sold out)
- The delivery fee, dish prices, and any discounts are disclosed pre-payment at checkout, but are **subject to change at any time without notice** — the price shown at checkout for a given order is what applies to that order only, and does not lock in future pricing
- Separate catering inquiry process for events (priced per enquiry)

### 4.2 Payment
- Accepted payment methods (Stripe/credit card) — see Section 8.1 for full third-party payment processing terms
- When payment is captured (at order placement)
- Currency (CAD)
- Failed payment handling

### 4.3 Cancellations & Refunds
- Customer-initiated cancellation window (e.g. before cook accepts)
- Cook/Fricaa-initiated cancellation (item unavailable, no driver available)
- To request a refund, the Customer must submit a **refund request form** through the Fricaa Foods website; refunds are not issued automatically and are reviewed on a case-by-case basis
- No-refund circumstances (e.g. customer not present at delivery, wrong address given)

### 4.4 Delivery
- Estimated delivery/ETA windows are estimates, not guarantees
- Customer responsibility to provide accurate delivery address and be reasonably available
- What happens on failed delivery attempts (no refund vs. redelivery fee)

### 4.5 Food Safety, Allergens & Dietary Claims
- Customer responsibility to review ingredient lists and contact the Cook/Fricaa with allergy concerns *before* ordering
- Disclaimer: dishes are prepared in home kitchens (for community Cooks) which may not carry the same controls as commercial kitchens; cross-contamination risk disclosure
- No guarantee of "nut-free," "gluten-free," etc. unless explicitly and separately confirmed
- Direction to seek emergency medical care for allergic reactions; this is not the place for specific allergy handling instructions

### 4.6 Reviews & Conduct
- Reviews must reflect genuine experience; no fake/incentivized reviews
- Prohibited conduct: harassment of Cooks/Drivers, fraudulent chargebacks, abusive language
- Fricaa's right to remove reviews or restrict accounts (ties to admin `admin_delete_review` capability)

---

## 5. Cook (Vendor) Terms

### 5.1 Eligibility & Application
- Application/approval process (`submit_vendor_application`, Dex's manual `verified` approval)
- Right to reject or delay applications; no guaranteed approval timeline
- Required disclosures at signup (cuisine type, dishes, availability, own-delivery capability)

### 5.2 Legal & Regulatory Compliance (BC-Specific)
- Cook must hold a valid **Food Handler Certificate**, verified by Fricaa Foods staff through an interview process prior to onboarding
- Cook must comply with the BC **Food Safety Act** and any applicable municipal (Nanaimo) home-based business licensing
- **Cooks are required to prepare all food sold through the Platform at a Fricaa Foods partner community commercial kitchen**, rather than in a private home kitchen. Fricaa Foods maintains partnerships with local community commercial kitchen facilities in the Nanaimo area for this purpose, and will provide approved Cooks with information on accessing these spaces as part of onboarding
- Cook is responsible for their own compliance with the health regulations applicable to the kitchen space they use; Fricaa does not itself inspect kitchens
- Cook must promptly notify Fricaa of any certification lapse, health order, or food safety incident
- Right to suspend/remove a Cook for non-compliance (ties to `admin_remove_vendor`)

### 5.3 Menu & Listings
- Cook selects dishes from the shared catalog they are able to prepare and confirms their own availability
- Cook is responsible for the accuracy of ingredient and allergen information for any dish they offer
- Featured placement (e.g. Dish of the Week) may rotate across Cooks from time to time

### 5.4 Commission & Payouts
- **25% commission to Fricaa / 75% to Cook** on every Cook-fulfilled order, taken automatically at checkout
- Payout schedule: commission payouts to Cooks are processed in a **daily batch at 11:30**, covering orders that have been completed for at least **30 hours** as of that batch run
- Fricaa's right to adjust the commission structure or any other pricing at any time, with or without advance notice

### 5.5 Order Acceptance & Fulfillment Obligations
- Cook accepts orders via the vendor portal (`accept_order`), subject to the 2-active-order cap
- Cook must honor stated turnaround time and prepare food matching the listing
- Consequences for repeated no-shows/cancellations (warning → suspension → removal)
- Cook's pickup address is shared with the platform/driver for logistics purposes only

### 5.6 Cook's Relationship to Fricaa
- Explicit statement: **Cooks are independent contractors / independent sellers, not employees of Fricaa**
- Cook is responsible for their own taxes, business licensing, and insurance
- Fricaa provides no guarantee of order volume or income

### 5.7 Termination
- Cook may deactivate/leave voluntarily
- Fricaa may remove a Cook for cause (food safety violation, repeated complaints, fraud); active orders reassigned to the pending pool per `admin_remove_vendor`
- Fricaa Foods reserves the right to withhold or refuse payment of any outstanding commission or payout owed to a Cook or Driver who terminates their agreement with Fricaa, whether voluntarily or for cause

---

## 6. Driver Terms

### 6.1 Categories of Drivers
- Distinguish: Dex personally, friends/family (informal), hired/self-applied drivers (formal application via `submit_driver_application`)
- Different liability/insurance implications for each category should be flagged for legal review

### 6.2 Eligibility & Compliance
- Valid driver's licence, appropriate vehicle
- **Drivers doing regular deliveries must carry commercial auto insurance** — verified by Fricaa Foods staff through an interview process prior to onboarding, the same way Cook food safety certification is verified (Section 5.2)
- Fricaa's right to verify/approve before activation (`verified`, `active` flags)

### 6.3 Independent Contractor Status
- Same as Cooks: Drivers are independent contractors, not employees
- Driver sets their own availability; no minimum shift requirement
- Driver is responsible for their own vehicle costs, fuel, insurance, and taxes

### 6.4 Delivery Conduct
- Handling food safely and promptly (temperature, spillage, tampering)
- Confirming delivery (`mark_picked_up`, `mark_delivered`) accurately and in good faith
- Prohibited conduct: opening/consuming order contents, unsafe driving, harassment of customers

### 6.5 Pay & Disputes
- Per-delivery pay is processed in the same **daily batch at 11:30**, covering deliveries completed for at least **30 hours** as of that batch run
- Dispute process for non-payment or disputed deliveries
- Fricaa Foods reserves the right to withhold or refuse payment of any outstanding pay owed to a Driver who terminates their agreement with Fricaa, whether voluntarily or for cause

---

## 7. Fricaa's Rights & Responsibilities

- Right to modify the platform, pricing rules, or these Terms at any time — including the delivery fee and dish pricing, which are subject to change without notice
- Right to remove any listing, review, Cook, Driver, or Customer account
- Right to run promotions (e.g. launch-week free delivery, Dish of the Week discount) and change/discontinue them
- Commitment to compliance efforts (target: fully compliant within 60 days of launch per the business plan) without over-promising specific outcomes

---

## 8. Payments, Pricing, Taxes & Third-Party Services

### 8.1 Payment Processing
- All payments are processed through **Stripe**, a third-party payment processor — Fricaa does not directly collect or store card details
- By placing an order, the Customer agrees to Stripe's own terms of service and privacy policy, in addition to these Terms
- Fricaa is not responsible for outages, errors, or delays caused by Stripe or any other payment processor
- Description of what Stripe handles on Fricaa's behalf: checkout session creation, card capture, and (per the current build) the initial order/payment confirmation webhook

### 8.2 Other Third-Party Services
Fricaa relies on several third-party providers to operate the platform. Each provider's own terms and privacy practices apply to the portion of the service they perform, and Fricaa is not liable for their outages, errors, security incidents, or changes to their service:

- **Supabase** — hosts the platform's database, authentication, and backend functions (order data, account credentials, vendor/driver records)
- **Resend** — sends transactional emails (order confirmations, cook/driver approval and invite emails, removal notices)
- **Google Maps** — provides driver navigation/directions deep-links; Fricaa does not control Google's routing accuracy or availability
- **Web Push (browser push notification service)** — delivers pending-order and pending-delivery notifications to Cooks and Drivers who opt in
- This list may change as the platform evolves; Fricaa is not obligated to notify users of every provider swap, but will update this section when it does

### 8.3 Pricing & Taxes
- All prices in CAD
- Sales tax (GST/PST as applicable in BC) — clarify who remits what, given Cooks (not Fricaa) are the seller of record on every order
- Chargeback policy and consequences for fraudulent disputes

---

## 9. Intellectual Property

- Fricaa owns the Fricaa Foods name, logo, brand assets, and platform software
- Cooks/Customers retain rights to their own submitted content (photos, reviews) but grant Fricaa a licence to display it on the platform
- No use of Fricaa branding by Cooks/Drivers without permission

---

## 10. Disclaimers & Limitation of Liability

- "As-is" platform disclaimer (typical technology-platform language)
- Food quality/safety disclaimer for all orders (Fricaa is a facilitator only — it has no kitchen and does not prepare, handle, or sell food)
- No liability for delays, missed ETAs, or driver unavailability beyond a stated cap (e.g. refund of delivery fee only)
- Liability cap language (standard for small platforms — needs lawyer input on an appropriate ceiling)
- Carve-outs that cannot be disclaimed under BC consumer protection law (flag for legal review — some limitation-of-liability clauses are unenforceable against consumers in BC)

---

## 11. Indemnification

- Cooks and Drivers indemnify Fricaa for claims arising from their own negligence, food safety violations, or unlawful conduct
- Customers indemnify Fricaa for misuse of the platform (fraud, false claims)

---

## 12. Privacy & Data

- Cross-reference to a separate Privacy Policy (not covered in this outline)
- What data is collected (order history, addresses, push subscriptions, payment tokens via Stripe)
- Data retention and deletion on account closure
- **Electronic communications consent (CASL):** By creating an account or placing an order, the user agrees to receive electronic messages from Fricaa Foods — including email and, once enabled in a future app update, SMS/MMS text messages — related to order confirmations, order status updates, account and approval notices, and other transactional communications. This consent is a condition of using the Platform's ordering, Cook, and Driver features. Email is the only channel currently active; SMS/MMS will be added as the app is updated, at which point this clause governs that channel as well without requiring renewed consent. Marketing/promotional messages (if any) will be separately opt-in and include an unsubscribe mechanism as required under Canada's Anti-Spam Legislation (CASL).

---

## 13. Dispute Resolution

- Informal resolution step (contact Fricaa first)
- Governing law (BC) and venue
- Arbitration clause (optional — decide whether small-scale platforms like this want to require arbitration or allow small claims court, which is often more practical at this size)

---

## 14. Termination of Agreement

- Either party may terminate (close account / deactivate)
- Effect of termination on pending orders, payouts, and reviews
- Survival of certain clauses (IP, indemnification, limitation of liability) post-termination

---

## 15. General Provisions

- Entire agreement clause
- Severability
- No waiver
- Assignment (Fricaa may assign in event of sale of the business; Cooks/Drivers/Customers may not assign their accounts)
- Notices (how Fricaa will communicate changes — email, in-app notice)
- Language (English; note if French translation is planned for broader Canadian compliance)

---

## Open Items to Resolve Before Publishing

Flagging gaps surfaced directly from the current build docs, so legal review has full context:

1. **Refund request form** — needs to actually exist on the website; Terms now assume it's there. Build it before publishing, or the clause overpromises.
2. **Batch payout job (11:30 daily, 30-hour completion threshold)** — needs to actually be implemented in the backend for both Cook commissions and Driver pay; nothing in the current schema/edge functions runs this yet.
3. **Interview-based verification process for Cook food safety certs and Driver insurance** — needs to actually be a defined, documented step in the approval workflow (currently `verified` is just a boolean Dex flips manually with no recorded verification method); Terms now claim a specific process happens, so it should be real and consistent for both Cooks and Drivers.
4. **Allergen/food safety liability split between Fricaa and individual Cooks** — needs explicit legal sign-off given home-kitchen prep.
5. **BC consumer protection law overlay** — some standard limitation-of-liability language is not enforceable against consumers in BC; needs a lawyer's pass specifically on Sections 10–11.
6. **"Subject to change at any time without notice" pricing language** — worth confirming with a lawyer that this holds up under BC consumer protection law for the price *shown at checkout on a placed order* (i.e. it should only apply prospectively to future orders, not retroactively alter an order already paid for).
7. **"Compensation already earned" carve-out** — the withhold-payment-on-termination clauses (5.7, 6.5) are broad enough that a lawyer will likely want a carve-out for completed work already owed, especially given the contractor-classification risk (see #8).
8. **Worker classification risk** — Cooks/Drivers are labeled independent contractors but the platform enforces caps, ETAs, batch-controlled pay, and a mandatory verification interview before onboarding; worth a lawyer's read on whether this level of control affects contractor status.
9. **Community commercial kitchen partnerships (Section 5.2) are not yet finalized** — Terms now state Fricaa "maintains partnerships" with local commercial kitchens, but as of this draft, outreach to prospective partners (e.g. Rising Hope Community Kitchen, Good Life Juice, Wellington Community Hall) is still in progress and none are confirmed. Do not publish this clause, or onboard any Cook under it, until at least one real, signed partnership is in place — otherwise this is another promised-but-not-built gap in the same category as items 1–3 above.
