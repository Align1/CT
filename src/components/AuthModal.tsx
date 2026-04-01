import { useState } from 'react';
import { motion } from 'framer-motion';
import { Film, Mail, Lock, User, Eye, EyeOff, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useAuth } from '@/contexts/AuthContext';

interface AuthModalProps {
  onClose: () => void;
  defaultMode?: 'signin' | 'signup';
}

export default function AuthModal({ onClose, defaultMode = 'signin' }: AuthModalProps) {
  const [mode, setMode] = useState<'signin' | 'signup' | 'reset'>(defaultMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [showVerificationMessage, setShowVerificationMessage] = useState(false);

  const { signIn, signUp, resetPassword } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    try {
      if (mode === 'signin') {
        const { error } = await signIn(email, password);
        if (error) {
          // Check if email is not verified
          if (error.message.includes('Email not confirmed')) {
            setShowVerificationMessage(true);
            setError('Please verify your email before signing in. Check your inbox for the verification link.');
          } else {
            throw error;
          }
        } else {
          onClose();
        }
      } else if (mode === 'signup') {
        const { error } = await signUp(email, password, fullName);
        if (error) throw error;
        setShowVerificationMessage(true);
        setSuccess('Account created! Please check your email to verify your account before signing in.');
      } else if (mode === 'reset') {
        const { error } = await resetPassword(email);
        if (error) throw error;
        setSuccess('Password reset email sent! Check your inbox.');
        setTimeout(() => setMode('signin'), 3000);
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendVerification = async () => {
    setLoading(true);
    setError(null);
    try {
      const { resendVerificationEmail } = useAuth();
      const { error } = await resendVerificationEmail(email);
      if (error) throw error;
      setSuccess('Verification email resent! Please check your inbox.');
    } catch (err: any) {
      setError(err.message || 'Failed to resend verification email.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-md"
      >
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader className="space-y-1">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Film className="h-6 w-6 text-red-600" />
                <CardTitle className="text-2xl text-white">ClipTrace</CardTitle>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </Button>
            </div>
            <CardDescription className="text-gray-400">
              {mode === 'signin' && 'Sign in to your account'}
              {mode === 'signup' && 'Create a new account'}
              {mode === 'reset' && 'Reset your password'}
            </CardDescription>
          </CardHeader>

          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-4">
              {error && (
                <Alert variant="destructive" className="bg-red-900/20 border-red-900">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {success && (
                <Alert className="bg-green-900/20 border-green-900">
                  <AlertDescription className="text-green-400">{success}</AlertDescription>
                </Alert>
              )}

              {showVerificationMessage && (
                <Alert className="bg-blue-900/20 border-blue-900">
                  <AlertDescription className="text-blue-400">
                    <div className="space-y-2">
                      <p>Didn't receive the email?</p>
                      <Button
                        type="button"
                        onClick={handleResendVerification}
                        disabled={loading}
                        variant="outline"
                        size="sm"
                        className="border-blue-700 text-blue-400 hover:bg-blue-900/30"
                      >
                        {loading && <Loader2 className="mr-2 h-3 w-3 animate-spin" />}
                        Resend Verification Email
                      </Button>
                    </div>
                  </AlertDescription>
                </Alert>
              )}

              {!showVerificationMessage && (
                <>
                  {mode === 'signup' && (
                    <div className="space-y-2">
                      <Label htmlFor="fullName" className="text-gray-300">Full Name</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          id="fullName"
                          type="text"
                          placeholder="John Doe"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="pl-10 bg-gray-800 border-gray-700 text-white"
                        />
                      </div>
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-gray-300">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="pl-10 bg-gray-800 border-gray-700 text-white"
                      />
                    </div>
                  </div>

                  {mode !== 'reset' && (
                    <div className="space-y-2">
                      <Label htmlFor="password" className="text-gray-300">Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          id="password"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="••••••••"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required
                          minLength={6}
                          className="pl-10 pr-10 bg-gray-800 border-gray-700 text-white"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-3 text-gray-400 hover:text-white"
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>
                  )}

                  {mode === 'signin' && (
                    <button
                      type="button"
                      onClick={() => setMode('reset')}
                      className="text-sm text-red-500 hover:text-red-400"
                    >
                      Forgot password?
                    </button>
                  )}
                </>
              )}
            </CardContent>

            {!showVerificationMessage && (
              <CardFooter className="flex flex-col space-y-4">
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-red-600 hover:bg-red-700 text-white"
                >
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {mode === 'signin' && 'Sign In'}
                  {mode === 'signup' && 'Create Account'}
                  {mode === 'reset' && 'Send Reset Link'}
                </Button>

                <div className="text-center text-sm text-gray-400">
                  {mode === 'signin' && (
                    <>
                      Don't have an account?{' '}
                      <button
                        type="button"
                        onClick={() => setMode('signup')}
                        className="text-red-500 hover:text-red-400"
                      >
                        Sign up
                      </button>
                    </>
                  )}
                  {mode === 'signup' && (
                    <>
                      Already have an account?{' '}
                      <button
                        type="button"
                        onClick={() => setMode('signin')}
                        className="text-red-500 hover:text-red-400"
                      >
                        Sign in
                      </button>
                    </>
                  )}
                  {mode === 'reset' && (
                    <>
                      Remember your password?{' '}
                      <button
                        type="button"
                        onClick={() => setMode('signin')}
                        className="text-red-500 hover:text-red-400"
                      >
                        Sign in
                      </button>
                    </>
                  )}
                </div>
              </CardFooter>
            )}
          </form>
        </Card>
      </motion.div>
    </div>
  );
}