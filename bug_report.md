**Bug Report**

*   **File:** `functions/src/checkoutCreate.ts`
*   **Line(s):** 38
*   **Description:** The platform fee is calculated using `Math.floor(amountCents * 0.10)`. If `amountCents` is less than 10, the `platformFeeCents` will be 0. According to Stripe's documentation, the `application_fee_amount` must be a positive integer. A value of 0 will cause the `stripe.paymentIntents.create` call to fail for low-priced items.
*   **Proposed Fix:** I will change the calculation to use `Math.max(1, Math.floor(amountCents * 0.10))` to ensure the platform fee is at least 1 cent. This will prevent the Stripe API call from failing for low-priced items.