import Link from "next/link";
import LegalPage, { legalMetadata } from "@/components/LegalPage";

const DESCRIPTION =
  "Buncho is a digital service. This page explains how Pro access is delivered and why there is no shipping or exchange.";

export const metadata = legalMetadata({
  title: "Shipping and Exchange Policy",
  description: DESCRIPTION,
  path: "/shipping-exchange",
});

export default function ShippingExchangePage() {
  return (
    <LegalPage
      title="Shipping and Exchange Policy"
      path="/shipping-exchange"
      updated="2026-12-09"
      description={DESCRIPTION}
    >
      <p>
        Buncho sells a digital service only. We do not sell or ship any
        physical goods.
      </p>

      <h2>1. Shipping and delivery</h2>
      <ul>
        <li>
          <strong>No physical shipping.</strong> There is no courier, no
          delivery address and no shipping charge.
        </li>
        <li>
          <strong>Delivery is digital and instant.</strong> After a successful
          payment, Buncho Pro is turned on for your account, usually within a
          few seconds. You can use it from any device by logging in.
        </li>
        <li>
          <strong>Where to see it.</strong> Your Pro status and when it ends
          are shown in your account, and the payment confirmation page shows the
          result of your payment.
        </li>
        <li>
          <strong>Worldwide access.</strong> Pro can be used anywhere you can
          open Buncho, in India or abroad.
        </li>
      </ul>

      <h2>2. If Pro does not appear after paying</h2>
      <p>
        If your payment went through but Pro is not active, first wait a minute
        and refresh the page or log out and back in. Sometimes the bank takes a
        little longer to confirm. If it still does not appear, email{" "}
        <a href="mailto:bunchohq@gmail.com">bunchohq@gmail.com</a> with your
        account email and payment ID. We will activate it or refund you as
        described in our{" "}
        <Link href="/cancellation-refund">Cancellation and Refund Policy</Link>.
      </p>

      <h2>3. Exchange</h2>
      <p>
        Because Pro is a digital service delivered to your account, there is
        nothing to exchange or return, and we do not offer exchanges for a
        different plan, product or account once Pro has been activated.
      </p>
      <ul>
        <li>
          Pro access is tied to the account you paid from and cannot be
          transferred to another account.
        </li>
        <li>
          If you paid from the wrong account by mistake, contact us within 7
          days and we will look at fixing it.
        </li>
      </ul>

      <h2>4. Refunds</h2>
      <p>
        Refunds for duplicate, failed or wrongly charged payments are covered
        in our{" "}
        <Link href="/cancellation-refund">Cancellation and Refund Policy</Link>.
      </p>

      <h2>5. Contact</h2>
      <p>
        Questions about delivery? Email us at{" "}
        <a href="mailto:bunchohq@gmail.com">bunchohq@gmail.com</a>.
      </p>
    </LegalPage>
  );
}