import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Film, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function PrivacyPolicy() {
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
              <CardTitle className="text-3xl sm:text-4xl text-white">Privacy Policy</CardTitle>
              <p className="text-gray-400 mt-2">Last Updated: December 2024</p>
            </CardHeader>
            <CardContent className="prose prose-invert max-w-none space-y-6 text-gray-300">
              <section>
                <h2 className="text-2xl font-semibold text-white mb-3">1. Introduction</h2>
                <p>
                  ClipTrace ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our video clip identification service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-3">2. Information We Collect</h2>
                
                <h3 className="text-xl font-semibold text-white mb-2">2.1 Information You Provide</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Account Information:</strong> Email address, name, password</li>
                  <li><strong>Payment Information:</strong> Billing details processed securely through our payment processor</li>
                  <li><strong>Video Clips:</strong> Video files or URLs you submit for analysis</li>
                  <li><strong>Communications:</strong> Messages you send to our support team</li>
                </ul>

                <h3 className="text-xl font-semibold text-white mb-2 mt-4">2.2 Automatically Collected Information</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Usage Data:</strong> Features used, analysis history, timestamps</li>
                  <li><strong>Device Information:</strong> Browser type, operating system, IP address</li>
                  <li><strong>Cookies:</strong> Session cookies for authentication and preferences</li>
                  <li><strong>Analytics:</strong> Aggregated usage statistics for service improvement</li>
                </ul>

                <h3 className="text-xl font-semibold text-white mb-2 mt-4">2.3 Video Analysis Data</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Visual features extracted from uploaded clips</li>
                  <li>Scene fingerprints and metadata</li>
                  <li>Match results and confidence scores</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-3">3. How We Use Your Information</h2>
                <p>We use collected information for:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Service Delivery:</strong> Processing video clips and providing movie identification results</li>
                  <li><strong>Account Management:</strong> Creating and maintaining your account</li>
                  <li><strong>Payment Processing:</strong> Handling subscriptions and billing</li>
                  <li><strong>Service Improvement:</strong> Analyzing usage patterns to enhance our AI algorithms</li>
                  <li><strong>Communication:</strong> Sending service updates, security alerts, and support messages</li>
                  <li><strong>Legal Compliance:</strong> Meeting legal obligations and enforcing our Terms of Service</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-3">4. Data Storage and Retention</h2>
                
                <h3 className="text-xl font-semibold text-white mb-2">4.1 Video Clips</h3>
                <p>
                  <strong>Important:</strong> We do NOT permanently store your uploaded video clips. Videos are processed in memory and deleted immediately after analysis is complete. Only extracted features and metadata are retained.
                </p>

                <h3 className="text-xl font-semibold text-white mb-2 mt-4">4.2 Analysis History</h3>
                <p>
                  Search history (including match results and timestamps) is stored in your account for your convenience. You can delete individual items or clear your entire history at any time.
                </p>

                <h3 className="text-xl font-semibold text-white mb-2 mt-4">4.3 Account Data</h3>
                <p>
                  Account information is retained as long as your account is active. After account deletion, personal data is removed within 30 days, except where retention is required by law.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-3">5. Data Sharing and Disclosure</h2>
                <p>We do NOT sell your personal information. We may share data with:</p>
                
                <h3 className="text-xl font-semibold text-white mb-2">5.1 Service Providers</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Payment Processors:</strong> Stripe/Paddle for subscription billing</li>
                  <li><strong>Cloud Infrastructure:</strong> AWS/Google Cloud for hosting and processing</li>
                  <li><strong>Movie Database:</strong> TMDB for movie information and metadata</li>
                  <li><strong>Analytics:</strong> Aggregated, anonymized usage statistics</li>
                </ul>

                <h3 className="text-xl font-semibold text-white mb-2 mt-4">5.2 Legal Requirements</h3>
                <p>
                  We may disclose information if required by law, court order, or to protect our rights and safety.
                </p>

                <h3 className="text-xl font-semibold text-white mb-2 mt-4">5.3 Business Transfers</h3>
                <p>
                  In the event of a merger, acquisition, or sale of assets, user information may be transferred to the acquiring entity.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-3">6. Your Rights and Choices</h2>
                
                <h3 className="text-xl font-semibold text-white mb-2">6.1 Access and Correction</h3>
                <p>You can access and update your account information through your account settings.</p>

                <h3 className="text-xl font-semibold text-white mb-2 mt-4">6.2 Data Deletion</h3>
                <p>You can:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Delete individual search history items</li>
                  <li>Clear your entire search history</li>
                  <li>Request account deletion (contact support)</li>
                </ul>

                <h3 className="text-xl font-semibold text-white mb-2 mt-4">6.3 Marketing Communications</h3>
                <p>You can opt out of promotional emails by clicking the unsubscribe link or updating your preferences.</p>

                <h3 className="text-xl font-semibold text-white mb-2 mt-4">6.4 Cookies</h3>
                <p>You can control cookies through your browser settings, though this may affect service functionality.</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-3">7. GDPR Compliance (EU Users)</h2>
                <p>If you are in the European Economic Area (EEA), you have additional rights:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Right to Access:</strong> Request a copy of your personal data</li>
                  <li><strong>Right to Rectification:</strong> Correct inaccurate data</li>
                  <li><strong>Right to Erasure:</strong> Request deletion of your data</li>
                  <li><strong>Right to Restriction:</strong> Limit how we process your data</li>
                  <li><strong>Right to Portability:</strong> Receive your data in a machine-readable format</li>
                  <li><strong>Right to Object:</strong> Object to certain processing activities</li>
                  <li><strong>Right to Withdraw Consent:</strong> Withdraw consent at any time</li>
                </ul>
                <p className="mt-3">
                  To exercise these rights, contact us at privacy@cliptrace.com
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-3">8. Security</h2>
                <p>We implement industry-standard security measures:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Encryption in transit (HTTPS/TLS)</li>
                  <li>Encryption at rest for stored data</li>
                  <li>Secure authentication and password hashing</li>
                  <li>Regular security audits and updates</li>
                  <li>Access controls and monitoring</li>
                </ul>
                <p className="mt-3">
                  However, no method of transmission over the internet is 100% secure. We cannot guarantee absolute security.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-3">9. Children's Privacy</h2>
                <p>
                  ClipTrace is not intended for users under 13 years of age. We do not knowingly collect personal information from children under 13. If you believe we have collected such information, please contact us immediately.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-3">10. International Data Transfers</h2>
                <p>
                  Your information may be transferred to and processed in countries other than your own. We ensure appropriate safeguards are in place for such transfers, including standard contractual clauses approved by the European Commission.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-3">11. Changes to This Policy</h2>
                <p>
                  We may update this Privacy Policy from time to time. We will notify you of significant changes via email or through the Service. The "Last Updated" date at the top indicates when the policy was last revised.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-3">12. Contact Us</h2>
                <p>
                  For questions about this Privacy Policy or our data practices, contact us at:
                </p>
                <p className="mt-2">
                  Email: privacy@cliptrace.com<br />
                  Data Protection Officer: dpo@cliptrace.com<br />
                  Address: [Your Business Address]
                </p>
              </section>

              <div className="border-t border-gray-700 pt-6 mt-8">
                <p className="text-sm text-gray-400">
                  By using ClipTrace, you acknowledge that you have read and understood this Privacy Policy.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
