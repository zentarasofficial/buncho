import Link from "next/link";
import LegalPage, { legalMetadata } from "@/components/LegalPage";

const DESCRIPTION =
  "How cancellation and refunds work for Buncho Pro payments, including failed payments, duplicate charges and how to contact us.";

export const metadata = legalMetadata({
  title: "Cancellation and Refund Policy",
  description: DESCRIPTION,
  path: "/cancellation-refund",
});

export default function CancellationRefundPage() {
  return (
    <LegalPage
      title="Cancellation and Refund Policy"
      path="/cancellation-refund"
      updated="2026-12-09"
      description={DESCRIPTION}
    >
      <p>
        This policy explains how cancellation and refunds work for Buncho Pro.
        Buncho is a digital service, so there is nothing to ship or return.
        Please read it before you pay.
      </p>

      <h2>1. How Buncho Pro billing works</h2>
      <ul>
        <li>
          Each Pro payment is a <strong>one-time payment</strong> for a fixed
          period of Pro access (shown on the pricing page before you pay).
        </li>
        <li>
          Pro does <strong>not renew automatically</strong>. We never charge
          you again unless you choose to pay again.
        </li>
        <li>
          Payments are processed securely by Razorpay. We do not store your
          card, UPI or bank details.
        </li>
      </ul>

      <h2>2. Cancellation</h2>
      <p>
        Because Pro does not renew automatically, there is no subscription to
        cancel and no future charge to stop. When your paid period ends, your
        account simply returns to the free plan. Your answers, bookmarks and
        progress are kept.
      </p>
      <p>
        You can delete your account at any time. Deleting your account does not
        automatically trigger a refund for a Pro period you have already paid
        for.
      </p>

      <h2>3. When you are eligible for a refund</h2>
      <p>We will refund you in these cases:</p>
      <ul>
        <li>
          <strong>Duplicate payment:</strong> you were charged more than once
          for the same upgrade. We refund the extra payment in full.
        </li>
        <li>
          <strong>Payment taken but Pro not activated:</strong> money left your
          account but Pro did not turn on, and we cannot fix it within 3
          working days of you contacting us.
        </li>
        <li>
          <strong>Technical problem on our side:</strong> a fault in Buncho
          stopped you from using Pro and we could not resolve it.
        </li>
        <li>
          <strong>Unauthorised payment:</strong> you did not make the payment.
          Please contact us as soon as you notice it.
        </li>
      </ul>

      <h2>3A. When we do not give a refund</h2>
      <ul>
        <li>
          You changed your mind after Pro was activated and you have used or
          could use Pro content.
        </li>
        <li>
          You forgot to use Pro during the paid period, or did not need it for
          as long as you expected.
        </li>
        <li>
          Your account was suspended or closed for breaking our{" "}
          <Link href="/terms">Terms of Service</Link>.
        </li>
        <li>
          You paid with a promo code or offer and later want a different price.
          Prices and promo codes are applied before payment and cannot be
          changed afterwards.
        </li>
      </ul>

      <h2>4. Failed or incomplete payments</h2>
      <p>
        If a payment fails or the payment window is closed before you pay, you
        have not been charged. If money was deducted from your account but the
        payment shows as failed, your bank or payment provider normally
        reverses it automatically within 5 to 7 working days. If it does not,
        email us with the details below and we will help you trace it.
      </p>

      <h2>5. How to request a refund</h2>
      <p>
        Email{" "}
        <a href="mailto:bunchohq@gmail.com">bunchohq@gmail.com</a> within{" "}
        <strong>7 days</strong> of the payment with:
      </p>
      <ul>
        <li>The email address of your Buncho account</li>
        <li>The date and amount of the payment</li>
        <li>
          The Razorpay payment ID or order ID (shown on your payment
          confirmation)
        </li>
        <li>A short description of the problem</li>
      </ul>
      <p>
        We usually reply within 2 working days.
      </p>

      <h2>6. How and when refunds are paid</h2>
      <ul>
        <li>
          Approved refunds go back to the <strong>original payment method</strong>{" "}
          (card, UPI, net banking or wallet) through Razorpay. We cannot refund
          to a different account.
        </li>
        <li>
          We start the refund within 3 working days of approving it. Your bank
          or provider then usually takes 5 to 7 working days to show it in your
          account.
        </li>
        <li>
          Payments made in USD are refunded in the currency you paid. The
          amount you receive can differ slightly because of your bank&apos;s
          exchange rate and fees.
        </li>
        <li>
          If we refund a Pro payment, the Pro access and any bonus days from
          that payment end when the refund is issued.
        </li>
      </ul>

      <h2>7. Changes to this policy</h2>
      <p>
        We may update this policy from time to time. The date at the top shows
        when it last changed. The policy that applies to a payment is the one
        in force on the day you paid.
      </p>

      <h2>8. Contact</h2>
      <p>
        Questions about a payment or refund? Email us at{" "}
        <a href="mailto:bunchohq@gmail.com">bunchohq@gmail.com</a>.
      </p>
    </LegalPage>
  );
}