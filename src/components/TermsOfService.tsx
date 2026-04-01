import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Film, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function TermsOfService() {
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
              <CardTitle className="text-3xl sm:text-4xl text-white">Terms of Service</CardTitle>
              <p className="text-gray-400 mt-2">Last Updated: December 2024</p>
            </CardHeader>
            <CardContent className="prose prose-invert max-w-none space-y-6 text-gray-300">
              <section>
                <h2 className="text-2xl font-semibold text-white mb-3">1. Acceptance of Terms</h2>
                <p>
                  By accessing and using ClipTrace ("Service"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to these Terms of Service, please do not use our Service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-3">2. Description of Service</h2>
                <p>
                  ClipTrace provides a video clip identification service that uses AI technology to match uploaded video clips with movies in our database. The Service includes:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Video clip upload and URL submission functionality</li>
                  <li>AI-powered movie scene identification</li>
                  <li>Movie information and streaming availability</li>
                  <li>Search history management</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-3">3. User Accounts and Subscriptions</h2>
                <h3 className="text-xl font-semibold text-white mb-2">3.1 Account Registration</h3>
                <p>
                  To access certain features, you may need to create an account. You are responsible for maintaining the confidentiality of your account credentials.
                </p>

                <h3 className="text-xl font-semibold text-white mb-2 mt-4">3.2 Subscription Plans</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Free Plan:</strong> 3 clip analyses per month with basic features</li>
                  <li><strong>Pro Plan:</strong> Unlimited analyses with advanced features ($4.99/month or $50.99/year)</li>
                  <li><strong>Enterprise Plan:</strong> Custom solutions for businesses ($49.99/month or $509.99/year)</li>
                </ul>

                <h3 className="text-xl font-semibold text-white mb-2 mt-4">3.3 Free Trial</h3>
                <p>
                  Pro plan subscribers may be eligible for a free trial period. After the trial period ends, your subscription will automatically renew at the regular subscription rate unless cancelled before the trial ends.
                </p>

                <h3 className="text-xl font-semibold text-white mb-2 mt-4">3.4 Billing and Renewal</h3>
                <p>
                  Subscriptions automatically renew at the end of each billing period unless cancelled. You will be charged the then-current rate for your subscription plan.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-3">4. Acceptable Use</h2>
                <p>You agree NOT to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Upload content that infringes on intellectual property rights</li>
                  <li>Upload illegal, harmful, or offensive content</li>
                  <li>Attempt to reverse engineer or compromise the Service</li>
                  <li>Use the Service for any automated or bulk processing without authorization</li>
                  <li>Share your account credentials with others</li>
                  <li>Resell or redistribute the Service without permission</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-3">5. Intellectual Property</h2>
                <h3 className="text-xl font-semibold text-white mb-2">5.1 Your Content</h3>
                <p>
                  You retain all rights to the video clips you upload. By uploading content, you grant ClipTrace a limited license to process and analyze your clips solely for the purpose of providing the Service.
                </p>

                <h3 className="text-xl font-semibold text-white mb-2 mt-4">5.2 Our Content</h3>
                <p>
                  The Service, including its design, features, and functionality, is owned by ClipTrace and protected by copyright, trademark, and other intellectual property laws.
                </p>

                <h3 className="text-xl font-semibold text-white mb-2 mt-4">5.3 Third-Party Content</h3>
                <p>
                  Movie information and metadata are provided by third-party services (TMDB). We do not claim ownership of this content.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-3">6. Privacy and Data</h2>
                <p>
                  Your use of the Service is also governed by our Privacy Policy. We do not permanently store your uploaded video clips. Analysis data may be retained for service improvement purposes as described in our Privacy Policy.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-3">7. Disclaimers and Limitations</h2>
                <h3 className="text-xl font-semibold text-white mb-2">7.1 Service Accuracy</h3>
                <p>
                  While we strive for accuracy, ClipTrace does not guarantee 100% accurate movie identification. Results are provided "as is" without warranties of any kind.
                </p>

                <h3 className="text-xl font-semibold text-white mb-2 mt-4">7.2 Service Availability</h3>
                <p>
                  We do not guarantee uninterrupted or error-free service. The Service may be temporarily unavailable for maintenance or technical issues.
                </p>

                <h3 className="text-xl font-semibold text-white mb-2 mt-4">7.3 Limitation of Liability</h3>
                <p>
                  To the maximum extent permitted by law, ClipTrace shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of the Service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-3">8. Cancellation and Refunds</h2>
                <p>
                  You may cancel your subscription at any time through your account settings. Cancellations take effect at the end of the current billing period. Please see our Refund Policy for information about refunds.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-3">9. Modifications to Terms</h2>
                <p>
                  We reserve the right to modify these Terms at any time. We will notify users of significant changes via email or through the Service. Continued use of the Service after changes constitutes acceptance of the modified Terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-3">10. Termination</h2>
                <p>
                  We reserve the right to suspend or terminate your account if you violate these Terms or engage in fraudulent or illegal activity.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-3">11. Governing Law</h2>
                <p>
                  These Terms shall be governed by and construed in accordance with the laws of [Your Jurisdiction], without regard to its conflict of law provisions.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-3">12. Contact Information</h2>
                <p>
                  For questions about these Terms, please contact us at:
                </p>
                <p className="mt-2">
                  Email: legal@cliptrace.com<br />
                  Address: [Your Business Address]
                </p>
              </section>

              <div className="border-t border-gray-700 pt-6 mt-8">
                <p className="text-sm text-gray-400">
                  By using ClipTrace, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
