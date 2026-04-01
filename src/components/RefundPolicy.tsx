import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Film, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function RefundPolicy() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link to="/">
            <div className="flex items-center gap-2">
              <Film className="h-6 w-6 text-red-600" />
              <span className="text-xl font-bold">ClipTrace</span>
            </div>
          </Link>
          <Link to="/">
            <Button variant="ghost" className="text-gray-400 hover:text-white">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <Card className="bg-gray-900 border-gray-800">
            <CardHeader>
              <CardTitle className="text-3xl sm:text-4xl text-white">Refund Policy</CardTitle>
              <p className="text-gray-400 mt-2">Last Updated: December 2024</p>
            </CardHeader>
            <CardContent className="prose prose-invert max-w-none space-y-6 text-gray-300">
              <section>
                <h2 className="text-2xl font-semibold text-white mb-3">1. Overview</h2>
                <p>
                  At ClipTrace, we want you to be completely satisfied with our service. This Refund Policy outlines the circumstances under which refunds may be issued for subscription payments.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-3">2. Free Trial Period</h2>
                <p>
                  Pro plan subscribers are eligible for a free trial period. During this trial:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>You will NOT be charged until the trial period ends</li>
                  <li>You can cancel at any time during the trial without being charged</li>
                  <li>If you don't cancel, your subscription will automatically begin at the end of the trial</li>
                  <li>No refunds are necessary for trial cancellations as no payment was made</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-3">3. Refund Eligibility</h2>
                
                <h3 className="text-xl font-semibold text-white mb-2">3.1 7-Day Money-Back Guarantee</h3>
                <p>
                  For new subscribers (first-time purchasers only):
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>You may request a full refund within 7 days of your initial subscription payment</li>
                  <li>This applies to both monthly and annual subscriptions</li>
                  <li>The refund must be requested before 7 days have elapsed from the payment date</li>
                  <li>This guarantee applies once per customer</li>
                </ul>

                <h3 className="text-xl font-semibold text-white mb-2 mt-4">3.2 Service Issues</h3>
                <p>
                  Refunds may be issued if:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>The service was unavailable for an extended period (more than 48 consecutive hours)</li>
                  <li>A technical issue prevented you from using core features</li>
                  <li>You were charged incorrectly due to a billing error</li>
                  <li>You were charged after cancelling your subscription</li>
                </ul>
                <p className="mt-3">
                  <strong>Note:</strong> You must report service issues within 14 days of the incident for refund consideration.
                </p>

                <h3 className="text-xl font-semibold text-white mb-2 mt-4">3.3 Duplicate Charges</h3>
                <p>
                  If you were accidentally charged multiple times for the same subscription period, we will refund the duplicate charge(s) immediately.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-3">4. Non-Refundable Situations</h2>
                <p>
                  Refunds will NOT be issued in the following cases:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>After 7 Days:</strong> Refund requests made more than 7 days after the initial payment (except for service issues)</li>
                  <li><strong>Renewal Payments:</strong> Automatic subscription renewals (you should cancel before renewal if you don't want to continue)</li>
                  <li><strong>Partial Month/Year:</strong> Unused portions of a subscription period after cancellation</li>
                  <li><strong>Change of Mind:</strong> Simply deciding you no longer want the service after the 7-day period</li>
                  <li><strong>Violation of Terms:</strong> Account termination due to Terms of Service violations</li>
                  <li><strong>Free Plan:</strong> The free plan has no associated costs and therefore no refunds</li>
                  <li><strong>Inaccurate Results:</strong> While we strive for accuracy, occasional misidentifications are not grounds for refunds</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-3">5. How to Request a Refund</h2>
                <p>
                  To request a refund:
                </p>
                <ol className="list-decimal pl-6 space-y-2">
                  <li>Contact our support team at <strong>support@cliptrace.com</strong></li>
                  <li>Include your account email and subscription details</li>
                  <li>Provide a brief explanation of why you're requesting a refund</li>
                  <li>Include any relevant screenshots or error messages (for technical issues)</li>
                </ol>
                <p className="mt-3">
                  We will review your request and respond within 2-3 business days.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-3">6. Refund Processing</h2>
                
                <h3 className="text-xl font-semibold text-white mb-2">6.1 Approval Timeline</h3>
                <p>
                  Once your refund request is approved:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Refunds are processed within 5-7 business days</li>
                  <li>You will receive a confirmation email when the refund is initiated</li>
                </ul>

                <h3 className="text-xl font-semibold text-white mb-2 mt-4">6.2 Payment Method</h3>
                <p>
                  Refunds are issued to the original payment method:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Credit/Debit Card:</strong> 5-10 business days to appear on your statement</li>
                  <li><strong>PayPal:</strong> 3-5 business days</li>
                  <li><strong>Other Methods:</strong> Timing varies by payment processor</li>
                </ul>

                <h3 className="text-xl font-semibold text-white mb-2 mt-4">6.3 Account Access</h3>
                <p>
                  After a refund is issued:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Your subscription will be cancelled immediately</li>
                  <li>You will lose access to premium features</li>
                  <li>Your account will revert to the free plan</li>
                  <li>Your search history will be retained unless you delete your account</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-3">7. Cancellation vs. Refund</h2>
                <p>
                  <strong>Important Distinction:</strong>
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Cancellation:</strong> Stops future charges but does not refund the current period. You retain access until the end of the billing period.</li>
                  <li><strong>Refund:</strong> Returns your payment and immediately terminates your subscription access.</li>
                </ul>
                <p className="mt-3">
                  If you want to avoid future charges but continue using the service for the remainder of your paid period, choose cancellation instead of requesting a refund.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-3">8. Annual Subscriptions</h2>
                <p>
                  For annual subscriptions:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>The 7-day money-back guarantee applies to the full annual payment</li>
                  <li>After 7 days, annual subscriptions are non-refundable</li>
                  <li>You can cancel to prevent the next year's renewal</li>
                  <li>Pro-rated refunds are not available for unused months</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-3">9. Enterprise Plans</h2>
                <p>
                  Enterprise plan refunds are handled on a case-by-case basis:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Custom refund terms may be negotiated in your contract</li>
                  <li>Contact your account manager or enterprise@cliptrace.com</li>
                  <li>Standard refund policies may not apply to enterprise agreements</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-3">10. Chargebacks</h2>
                <p>
                  <strong>Please contact us before initiating a chargeback.</strong>
                </p>
                <p className="mt-2">
                  If you dispute a charge with your bank or credit card company:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Your account will be immediately suspended</li>
                  <li>We will provide documentation to your payment provider</li>
                  <li>Chargebacks may result in permanent account termination</li>
                  <li>We're happy to work with you directly to resolve any billing issues</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-3">11. Changes to This Policy</h2>
                <p>
                  We reserve the right to modify this Refund Policy at any time. Changes will be posted on this page with an updated "Last Updated" date. Continued use of the service after changes constitutes acceptance of the modified policy.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-3">12. Contact Information</h2>
                <p>
                  For refund requests or questions about this policy:
                </p>
                <p className="mt-2">
                  Email: support@cliptrace.com<br />
                  Billing: billing@cliptrace.com<br />
                  Response Time: 2-3 business days
                </p>
              </section>

              <div className="border-t border-gray-700 pt-6 mt-8">
                <p className="text-sm text-gray-400">
                  This Refund Policy is part of our Terms of Service. By subscribing to ClipTrace, you agree to this policy.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
