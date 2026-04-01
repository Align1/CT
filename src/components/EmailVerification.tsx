import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Film, CheckCircle2, XCircle, Loader2, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { supabase } from '@/lib/supabase';

export default function EmailVerification() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState<'verifying' | 'success' | 'error' | 'resend'>('verifying');
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [resending, setResending] = useState(false);

  useEffect(() => {
    const verifyEmail = async () => {
      const token = searchParams.get('token');
      const type = searchParams.get('type');

      if (type === 'signup' && token) {
        // Email verification link clicked
        try {
          const { error } = await supabase.auth.verifyOtp({
            token_hash: token,
            type: 'signup'
          });

          if (error) throw error;

          setStatus('success');
          setMessage('Email verified successfully! You can now sign in.');
          
          // Redirect to app after 3 seconds
          setTimeout(() => navigate('/app'), 3000);
        } catch (error: any) {
          console.error('Verification error:', error);
          setStatus('error');
          setMessage(error.message || 'Failed to verify email. The link may have expired.');
        }
      } else if (type === 'recovery') {
        // Password reset link
        setStatus('success');
        setMessage('Please enter your new password.');
      } else {
        // No token, show resend option
        setStatus('resend');
        setMessage('Please check your email for the verification link.');
      }
    };

    verifyEmail();
  }, [searchParams, navigate]);

  const handleResendEmail = async () => {
    if (!email) {
      setMessage('Please enter your email address');
      return;
    }

    setResending(true);
    try {
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email: email,
      });

      if (error) throw error;

      setMessage('Verification email sent! Please check your inbox.');
      setStatus('success');
    } catch (error: any) {
      setMessage(error.message || 'Failed to resend email');
      setStatus('error');
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="h-16 w-16 rounded-full bg-red-600/10 flex items-center justify-center">
                {status === 'verifying' && <Loader2 className="h-8 w-8 text-red-500 animate-spin" />}
                {status === 'success' && <CheckCircle2 className="h-8 w-8 text-green-500" />}
                {status === 'error' && <XCircle className="h-8 w-8 text-red-500" />}
                {status === 'resend' && <Mail className="h-8 w-8 text-blue-500" />}
              </div>
            </div>
            
            <div className="flex items-center justify-center gap-2 mb-2">
              <Film className="h-6 w-6 text-red-600" />
              <CardTitle className="text-2xl">ClipTrace</CardTitle>
            </div>
            
            <CardDescription className="text-gray-400">
              {status === 'verifying' && 'Verifying your email...'}
              {status === 'success' && 'Email Verified!'}
              {status === 'error' && 'Verification Failed'}
              {status === 'resend' && 'Verify Your Email'}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <Alert className={`${
              status === 'success' 
                ? 'bg-green-900/20 border-green-900' 
                : status === 'error'
                ? 'bg-red-900/20 border-red-900'
                : 'bg-blue-900/20 border-blue-900'
            }`}>
              <AlertDescription className={`${
                status === 'success' ? 'text-green-400' : 
                status === 'error' ? 'text-red-400' : 
                'text-blue-400'
              }`}>
                {message}
              </AlertDescription>
            </Alert>

            {status === 'resend' && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm text-gray-400">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-red-600"
                  />
                </div>
                
                <Button
                  onClick={handleResendEmail}
                  disabled={resending}
                  className="w-full bg-red-600 hover:bg-red-700 text-white"
                >
                  {resending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Resend Verification Email
                </Button>
              </div>
            )}

            {status === 'success' && (
              <Button
                onClick={() => navigate('/app')}
                className="w-full bg-red-600 hover:bg-red-700 text-white"
              >
                Go to App
              </Button>
            )}

            {status === 'error' && (
              <div className="space-y-2">
                <Button
                  onClick={() => setStatus('resend')}
                  className="w-full bg-red-600 hover:bg-red-700 text-white"
                >
                  Resend Verification Email
                </Button>
                <Button
                  onClick={() => navigate('/')}
                  variant="outline"
                  className="w-full border-gray-700 text-white hover:bg-gray-800"
                >
                  Back to Home
                </Button>
              </div>
            )}

            <div className="text-center">
              <button
                onClick={() => navigate('/')}
                className="text-sm text-gray-400 hover:text-white"
              >
                ← Back to Home
              </button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
