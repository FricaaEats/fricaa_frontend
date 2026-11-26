import { EFFECTIVE_DATE, SUPPORT_EMAIL } from "../lib/smsConsent.js";

export function TermsOfServicePage() {
  return (
    <main className="min-h-screen bg-cream px-5 py-12 md:px-20">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-2 text-4xl font-heading font-medium text-midnight">Terms of Service</h1>
        <p className="text-sm text-midnight/60 mb-8">
          Effective date: {EFFECTIVE_DATE} | Fricaa Foods | Governing law: Province of British Columbia, Canada
        </p>

        <div className="space-y-6">
          <section>
            <h2 className="text-2xl font-heading font-medium text-midnight mt-8 mb-4">1. Definitions</h2>
            <div className="space-y-3 text-midnight/80">
              <p><strong>Platform</strong> — the Fricaa Foods website, app, and related services</p>
              <p><strong>Customer</strong> — anyone who places an order</p>
              <p><strong>Cook / Vendor</strong> — independent community cooks who list dishes and fulfill orders through the marketplace</p>
              <p><strong>Driver</strong> — independent delivery personnel</p>
              <p><strong>Order</strong> — a completed, paid transaction</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-heading font-medium text-midnight mt-8 mb-4">2. Who Can Use the Platform</h2>
            <ul className="list-disc pl-6 text-midnight/80 space-y-2">
              <li>You must be 18 years of age or older to place an order or use the Platform. By agreeing to these Terms at checkout (or when applying as a Cook or Driver), you confirm that you are 18 or older</li>
              <li>You must provide accurate account information, including date of birth for age verification</li>
              <li>One account per person; you are responsible for your account security</li>
              <li>Fricaa Foods reserves the right to suspend or terminate accounts for violations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-heading font-medium text-midnight mt-8 mb-4">3. The Marketplace Model</h2>
            <div className="space-y-3 text-midnight/80">
              <p>
                <strong>Fricaa Foods operates no kitchen of its own.</strong> Fricaa is solely a marketplace connecting independent Cooks with Customers — Fricaa is a technology and payment facilitator, not a food seller.
              </p>
              <p>
                The Cook is the seller of record on every order; Fricaa is not a party to the sale of food itself. Fricaa is not the food preparer and disclaims responsibility for food quality/safety to the extent legally permitted, while still requiring Cooks to meet certification/licensing standards.
              </p>
              <p>
                Delivery is not performed by a licensed third-party logistics company. Delivery may be via Dex, informal drivers, or hired drivers, each with different arrangements.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-heading font-medium text-midnight mt-8 mb-4">4. Customer Terms</h2>

            <h3 className="text-lg font-semibold text-midnight/90 mt-6 mb-3">4.1 Placing Orders</h3>
            <p className="text-midnight/80 mb-3">
              Prices and delivery fees are disclosed pre-payment at checkout and are <strong>subject to change at any time without notice</strong>. The price shown at checkout for a given order is what applies to that order only.
            </p>

            <h3 className="text-lg font-semibold text-midnight/90 mt-6 mb-3">4.2 Payment</h3>
            <p className="text-midnight/80 mb-3">
              We accept payment via Stripe (credit card). Payment is captured at order placement in CAD. All payments are processed through Stripe, a third-party payment processor.
            </p>

            <h3 className="text-lg font-semibold text-midnight/90 mt-6 mb-3">4.3 Cancellations & Refunds</h3>
            <p className="text-midnight/80 mb-3">
              To request a refund, submit a refund request form through the Fricaa Foods website. Refunds are not issued automatically and are reviewed on a case-by-case basis. No refunds are issued for orders where the customer was not present at delivery or provided an incorrect address.
            </p>

            <h3 className="text-lg font-semibold text-midnight/90 mt-6 mb-3">4.4 Delivery</h3>
            <p className="text-midnight/80 mb-3">
              Estimated delivery windows are estimates, not guarantees. You are responsible for providing an accurate delivery address and being reasonably available to receive your order.
            </p>

            <h3 className="text-lg font-semibold text-midnight/90 mt-6 mb-3">4.5 Food Safety, Allergens & Dietary Claims</h3>
            <p className="text-midnight/80 mb-3">
              You are responsible for reviewing ingredient lists and contacting the Cook or Fricaa with allergy concerns <strong>before</strong> ordering.
            </p>
            <p className="text-midnight/80 mb-3">
              Dishes may be prepared in community commercial kitchens. We cannot guarantee "nut-free," "gluten-free," or other dietary claims unless explicitly and separately confirmed by the Cook beforehand.
            </p>

            <h3 className="text-lg font-semibold text-midnight/90 mt-6 mb-3">4.6 Reviews & Conduct</h3>
            <p className="text-midnight/80 mb-3">
              Reviews must reflect genuine experience. Prohibited conduct includes harassment of Cooks/Drivers, fraudulent chargebacks, and abusive language. Fricaa reserves the right to remove reviews or restrict accounts.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-heading font-medium text-midnight mt-8 mb-4">5. Cook (Vendor) Terms</h2>

            <h3 className="text-lg font-semibold text-midnight/90 mt-6 mb-3">5.1 Eligibility & Application</h3>
            <p className="text-midnight/80 mb-3">
              Your application goes through an approval process. Fricaa reserves the right to reject or delay applications with no guaranteed approval timeline.
            </p>

            <h3 className="text-lg font-semibold text-midnight/90 mt-6 mb-3">5.2 Legal & Regulatory Compliance</h3>
            <ul className="list-disc pl-6 text-midnight/80 space-y-2">
              <li>You must hold a valid Food Handler Certificate</li>
              <li>You must comply with the BC Food Safety Act and applicable municipal home-based business licensing</li>
              <li><strong>All food must be prepared at a Fricaa Foods partner community commercial kitchen</strong>, not in a private home kitchen</li>
              <li>You must promptly notify Fricaa of any certification lapse, health order, or food safety incident</li>
              <li>Fricaa reserves the right to suspend or remove you for non-compliance</li>
            </ul>

            <h3 className="text-lg font-semibold text-midnight/90 mt-6 mb-3">5.3 Menu & Listings</h3>
            <p className="text-midnight/80 mb-3">
              You select dishes you are able to prepare and confirm your availability. You are responsible for the accuracy of ingredient and allergen information for any dish you offer.
            </p>

            <h3 className="text-lg font-semibold text-midnight/90 mt-6 mb-3">5.4 Commission & Payouts</h3>
            <p className="text-midnight/80 mb-3">
              <strong>25% commission to Fricaa / 75% to Cook</strong> on every order, taken automatically at checkout. Payout schedule: commission payouts are processed in a daily batch at 11:30 AM, covering orders completed for at least 30 hours.
            </p>
            <p className="text-midnight/80 mb-3">
              Fricaa reserves the right to adjust the commission structure or any other pricing at any time, with or without advance notice.
            </p>

            <h3 className="text-lg font-semibold text-midnight/90 mt-6 mb-3">5.5 Order Acceptance & Fulfillment</h3>
            <p className="text-midnight/80 mb-3">
              You accept orders via the vendor portal, subject to our active order caps. You must honor stated turnaround time and prepare food matching the listing. Repeated no-shows or cancellations may result in suspension or removal.
            </p>

            <h3 className="text-lg font-semibold text-midnight/90 mt-6 mb-3">5.6 Your Relationship to Fricaa</h3>
            <p className="text-midnight/80 mb-3">
              <strong>You are an independent contractor / independent seller, not an employee of Fricaa.</strong> You are responsible for your own taxes, business licensing, and insurance. Fricaa provides no guarantee of order volume or income.
            </p>

            <h3 className="text-lg font-semibold text-midnight/90 mt-6 mb-3">5.7 Termination</h3>
            <p className="text-midnight/80 mb-3">
              You may deactivate your account voluntarily. Fricaa may remove you for cause (food safety violation, repeated complaints, fraud). Fricaa reserves the right to withhold payment of outstanding commissions upon termination.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-heading font-medium text-midnight mt-8 mb-4">6. Driver Terms</h2>

            <h3 className="text-lg font-semibold text-midnight/90 mt-6 mb-3">6.1 Eligibility & Compliance</h3>
            <ul className="list-disc pl-6 text-midnight/80 space-y-2">
              <li>Valid driver's licence and appropriate vehicle required</li>
              <li>Drivers doing regular deliveries must carry commercial auto insurance, verified by Fricaa before onboarding</li>
              <li>Fricaa reserves the right to verify/approve before activation</li>
            </ul>

            <h3 className="text-lg font-semibold text-midnight/90 mt-6 mb-3">6.2 Independent Contractor Status</h3>
            <p className="text-midnight/80 mb-3">
              <strong>You are an independent contractor, not an employee.</strong> You set your own availability with no minimum shift requirement. You are responsible for your own vehicle costs, fuel, insurance, and taxes.
            </p>

            <h3 className="text-lg font-semibold text-midnight/90 mt-6 mb-3">6.3 Delivery Conduct</h3>
            <ul className="list-disc pl-6 text-midnight/80 space-y-2">
              <li>Handle food safely and promptly (maintain temperature, prevent spillage and tampering)</li>
              <li>Confirm delivery accurately and in good faith</li>
              <li>Prohibited conduct: opening/consuming order contents, unsafe driving, harassment</li>
            </ul>

            <h3 className="text-lg font-semibold text-midnight/90 mt-6 mb-3">6.4 Pay</h3>
            <p className="text-midnight/80 mb-3">
              Per-delivery pay is processed in a daily batch at 11:30 AM, covering deliveries completed for at least 30 hours. Fricaa reserves the right to withhold payment of outstanding pay upon termination.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-heading font-medium text-midnight mt-8 mb-4">7. Fricaa's Rights</h2>
            <ul className="list-disc pl-6 text-midnight/80 space-y-2">
              <li>Right to modify the platform, pricing, or these Terms at any time</li>
              <li>Right to remove any listing, review, Cook, Driver, or Customer account</li>
              <li>Right to run promotions and change/discontinue them</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-heading font-medium text-midnight mt-8 mb-4">8. Payment & Third-Party Services</h2>

            <h3 className="text-lg font-semibold text-midnight/90 mt-6 mb-3">8.1 Payment Processing</h3>
            <p className="text-midnight/80 mb-3">
              All payments are processed through <strong>Stripe</strong>. By placing an order, you agree to Stripe's own terms of service and privacy policy. Fricaa is not responsible for Stripe outages, errors, or delays.
            </p>

            <h3 className="text-lg font-semibold text-midnight/90 mt-6 mb-3">8.2 Other Third-Party Services</h3>
            <p className="text-midnight/80 mb-3">
              Fricaa relies on Supabase (database hosting), Resend (email), Google Maps (navigation), and Web Push (notifications). Each provider's own terms apply, and Fricaa is not liable for their outages or errors.
            </p>

            <h3 className="text-lg font-semibold text-midnight/90 mt-6 mb-3">8.3 Pricing & Taxes</h3>
            <p className="text-midnight/80 mb-3">
              All prices are in CAD. GST/PST as applicable in BC applies to orders.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-heading font-medium text-midnight mt-8 mb-4">9. Intellectual Property</h2>
            <p className="text-midnight/80 mb-3">
              Fricaa owns the Fricaa Foods name, logo, brand assets, and platform software. Cooks/Customers retain rights to their own submitted content (photos, reviews) but grant Fricaa a licence to display it on the platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-heading font-medium text-midnight mt-8 mb-4">10. Disclaimers & Limitation of Liability</h2>
            <p className="text-midnight/80 mb-3">
              The platform is provided "as-is." Fricaa is a facilitator only — it has no kitchen and does not prepare, handle, or sell food. Fricaa is not liable for delays, missed ETAs, or driver unavailability beyond refund of delivery fee only.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-heading font-medium text-midnight mt-8 mb-4">11. Privacy & Communications</h2>
            <p className="text-midnight/80 mb-3">
              By creating an account or placing an order, you agree to receive electronic messages from Fricaa Foods by email related to order confirmations, status updates, account notices, and transactional communications. This is required to use the Platform.
            </p>
            <p className="text-midnight/80 mb-3">
              Please see our Privacy Policy for details on how we collect, use, and protect your information.
            </p>

            <h3 className="text-lg font-semibold text-midnight/90 mt-6 mb-3">11.1 Text message (SMS) updates</h3>
            <div className="space-y-3 text-midnight/80">
              <p><strong>Program:</strong> Fricaa Foods Order Updates.</p>
              <p>
                <strong>How you join:</strong> at checkout you can tick the optional box "Text me order updates from Fricaa Foods. Msg frequency varies. Msg &amp; data rates may apply. Reply STOP to opt out." You do not have to tick it to place an order.
              </p>
              <p>
                <strong>What we send:</strong> texts about your own order only: that we received it, that it is out for delivery, our on-time delivery guarantee, and, if your delivery is late, a one-time discount code for your next order. We do not send marketing texts.
              </p>
              <p>
                <strong>How often:</strong> message frequency varies by order, usually 3 messages per order (4 if a delivery is late).
              </p>
              <p>
                <strong>Cost:</strong> message and data rates may apply.
              </p>
              <p>
                <strong>Opting out and help:</strong> reply STOP at any time to stop all texts. You will get one confirmation and no further texts. Reply START to resubscribe. Reply HELP for help, or email <strong>{SUPPORT_EMAIL}</strong>.
              </p>
              <p>
                <strong>Your number:</strong> mobile numbers and SMS consent are not shared with third parties or affiliates for marketing or promotional purposes. Messages are sent through our SMS provider, Telnyx, as described in our Privacy Policy.
              </p>
              <p>
                <strong>Carriers:</strong> wireless carriers are not liable for delayed or undelivered messages.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-heading font-medium text-midnight mt-8 mb-4">12. Dispute Resolution & Termination</h2>
            <p className="text-midnight/80 mb-3">
              If you have a dispute with Fricaa, contact us first at <strong>{SUPPORT_EMAIL}</strong>. These Terms are governed by the laws of British Columbia, Canada.
            </p>
            <p className="text-midnight/80 mb-3">
              Either party may terminate the agreement. The effect of termination on pending orders, payouts, and reviews is described in Sections 5.7 and 6.4 above.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-heading font-medium text-midnight mt-8 mb-4">13. General</h2>
            <p className="text-midnight/80 mb-3">
              These Terms constitute the entire agreement between you and Fricaa Foods. If any provision is found invalid, the remaining provisions remain in effect. Fricaa may assign these Terms in the event of sale of the business; you may not assign your account.
            </p>
          </section>

          {/* <div className="bg-gold/10 border-l-4 border-gold p-4 mt-8 mb-4">
            <p className="text-sm text-midnight/80">
              <strong>Note:</strong> These terms are a structural draft and should be reviewed by legal counsel before publication, particularly regarding liability, BC consumer protection law, and food safety compliance.
            </p>
          </div> */}
        </div>
      </div>
    </main>
  );
}
