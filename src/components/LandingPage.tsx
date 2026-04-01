import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Film,
  Zap,
  Search,
  Clock,
  Tv,
  Shield,
  Check,
  ArrowRight,
  Sparkles,
  Database,
  TrendingUp
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import AuthModal from './AuthModal';
import TrendingFeed from './TrendingFeed';

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 }
  }
};

// Features data
const features = [
  {
    icon: <Zap className="h-6 w-6" />,
    title: 'Lightning Fast',
    description: 'Get results in seconds with our advanced AI-powered analysis engine'
  },
  {
    icon: <Database className="h-6 w-6" />,
    title: 'Massive Database',
    description: 'Access to over 1 million movies and TV shows from around the world'
  },
  {
    icon: <Search className="h-6 w-6" />,
    title: 'Precise Matching',
    description: 'Industry-leading accuracy with scene-level timestamp identification'
  },
  {
    icon: <Tv className="h-6 w-6" />,
    title: 'Streaming Links',
    description: 'Direct links to Netflix, Prime Video, Disney+, and more'
  },
  {
    icon: <Clock className="h-6 w-6" />,
    title: 'Search History',
    description: 'Keep track of all your searches and revisit them anytime'
  },
  {
    icon: <Shield className="h-6 w-6" />,
    title: 'Privacy First',
    description: 'Your uploads are processed securely and never stored permanently'
  }
];

export default function LandingPage() {
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');

  const handleGetStarted = (tier?: string) => {
    if (user) {
      navigate('/app');
    } else {
      setAuthMode('signup');
      setShowAuthModal(true);
    }
  };

  const handleSignIn = () => {
    setAuthMode('signin');
    setShowAuthModal(true);
  };

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-gray-800 sticky top-0 bg-black/80 backdrop-blur-md z-40">
        <motion.div
          className="container mx-auto px-4 sm:px-6 py-4 flex justify-between items-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-2">
            <Film className="h-6 w-6 sm:h-8 sm:w-8 text-red-600" />
            <span className="text-xl sm:text-2xl font-bold">ClipTrace</span>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            {user ? (
              <>
                <div className="hidden sm:flex items-center gap-2 text-sm text-gray-400">
                  <span>{profile?.email}</span>
                  <span className="px-2 py-1 bg-red-600/20 text-red-500 rounded text-xs uppercase">
                    {profile?.subscription_tier}
                  </span>
                </div>
                <Button
                  onClick={() => navigate('/app')}
                  className="bg-red-600 hover:bg-red-700 text-white text-sm sm:text-base"
                >
                  Go to App
                </Button>
                <Button
                  onClick={handleSignOut}
                  variant="ghost"
                  className="text-gray-400 hover:text-white text-sm sm:text-base"
                >
                  Sign Out
                </Button>
              </>
            ) : (
              <>
                <Button
                  onClick={handleSignIn}
                  variant="ghost"
                  className="text-gray-400 hover:text-white text-sm sm:text-base"
                >
                  Sign In
                </Button>
                <Button
                  onClick={() => handleGetStarted()}
                  className="bg-red-600 hover:bg-red-700 text-white text-sm sm:text-base"
                >
                  Get Started
                </Button>
              </>
            )}
          </div>
        </motion.div>
      </header>

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-red-900/20 via-black to-black"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        />

        <div className="relative container mx-auto px-4 sm:px-6 py-12 sm:py-20">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.div variants={itemVariants}>
              <Badge className="mb-4 bg-red-600 text-white border-0">
                <Sparkles className="h-3 w-3 mr-1" />
                Powered by AI Video Analysis
              </Badge>
            </motion.div>

            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent"
              variants={itemVariants}
            >
              Identify Any Movie Scene Instantly
            </motion.h1>

            <motion.p
              className="text-lg sm:text-xl text-gray-300 mb-8 max-w-2xl mx-auto"
              variants={itemVariants}
            >
              Upload a video clip or paste a URL, and ClipTrace will tell you exactly which movie it's from,
              where to watch it, and when the scene appears.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              variants={itemVariants}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  onClick={() => handleGetStarted()}
                  size="lg"
                  className="bg-red-600 hover:bg-red-700 text-white text-lg px-8 py-6"
                >
                  Try It Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="border-gray-600 text-white hover:bg-gray-800 text-lg px-8 py-6"
                >
                  <Film className="mr-2 h-5 w-5" />
                  Watch Demo
                </Button>
              </motion.div>
            </motion.div>

            <motion.div
              className="mt-8 flex items-center justify-center gap-6 text-sm text-gray-400"
              variants={itemVariants}
            >
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-500" />
                No credit card required
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-500" />
                3 free analyses
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Trending Identities Feed */}
      <section className="py-12 bg-black border-t border-gray-900 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6">
          <TrendingFeed />
        </div>
      </section>

      {/* Stats Section */}
      <motion.div
        className="bg-gray-900/50 border-y border-gray-800 py-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { value: '1M+', label: 'Movies in Database' },
              { value: '98%', label: 'Match Accuracy' },
              { value: '<5s', label: 'Average Analysis Time' },
              { value: '50K+', label: 'Happy Users' }
            ].map((stat, index) => (
              <motion.div key={index} variants={itemVariants}>
                <motion.div
                  className="text-3xl sm:text-4xl font-bold text-red-500 mb-2"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, type: "spring", stiffness: 200 }}
                >
                  {stat.value}
                </motion.div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Features Section */}
      <div className="container mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <motion.div
          className="text-center mb-12 sm:mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Powerful Features
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Everything you need to identify movie scenes and discover where to watch them
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <Card className="bg-gray-900 border-gray-800 hover:border-red-600 transition-colors h-full">
                <CardHeader>
                  <motion.div
                    className="h-12 w-12 rounded-lg bg-red-600/10 flex items-center justify-center text-red-500 mb-4"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    {feature.icon}
                  </motion.div>
                  <CardTitle className="text-white">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-400">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* How It Works */}
      <section className="py-12 sm:py-16 md:py-20 bg-gray-900/50">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            className="text-center mb-12 sm:mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              How It Works
            </h2>
            <p className="text-gray-400 text-lg">
              Three simple steps to identify any movie scene
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              {
                step: 1,
                title: 'Upload Your Clip',
                description: 'Drag & drop a video file or paste a URL from TikTok, YouTube, or any platform'
              },
              {
                step: 2,
                title: 'AI Analysis',
                description: 'Our AI analyzes visual features, colors, and composition to identify the movie'
              },
              {
                step: 3,
                title: 'Get Results',
                description: 'See the movie title, scene timestamp, and where to stream it instantly'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                className="text-center"
                variants={itemVariants}
              >
                <motion.div
                  className="h-16 w-16 rounded-full bg-red-600 flex items-center justify-center text-2xl font-bold mx-auto mb-4"
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, type: "spring", stiffness: 200 }}
                >
                  {item.step}
                </motion.div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-12 sm:py-16 md:py-20 bg-gray-900/50">
        <motion.div
          className="container mx-auto px-4 sm:px-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto">
              Choose the plan that's right for you
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            {/* Free Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Card className="bg-gray-800 border-gray-700 h-full flex flex-col">
                <CardHeader>
                  <CardTitle className="text-white text-xl sm:text-2xl">Free</CardTitle>
                  <CardDescription className="text-gray-400">Perfect for trying out</CardDescription>
                  <div className="mt-4">
                    <span className="text-3xl sm:text-4xl font-bold text-white">$0</span>
                    <span className="text-gray-400">/month</span>
                  </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <ul className="space-y-3 text-sm sm:text-base">
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300">3 clip analyses per month</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300">Basic movie information</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300">Search history</span>
                    </li>
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button
                    onClick={() => handleGetStarted('free')}
                    variant="outline"
                    className="w-full border-gray-600 text-white hover:bg-gray-700"
                  >
                    {user ? 'Go to App' : 'Get Started'}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>

            {/* Pro Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card className="bg-gradient-to-b from-red-900/20 to-gray-800 border-red-600 h-full flex flex-col relative">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-red-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </div>
                <CardHeader>
                  <CardTitle className="text-white text-xl sm:text-2xl">Pro</CardTitle>
                  <CardDescription className="text-gray-400">For movie enthusiasts</CardDescription>
                  <div className="mt-4">
                    <span className="text-3xl sm:text-4xl font-bold text-white">$4.99</span>
                    <span className="text-gray-400">/month</span>
                  </div>
                  <p className="text-sm text-gray-400 mt-2">or $50.99/year (save 15%)</p>
                </CardHeader>
                <CardContent className="flex-grow">
                  <ul className="space-y-3 text-sm sm:text-base">
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300"><strong>Unlimited</strong> clip analyses</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300">Advanced scene matching</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300">Detailed movie information</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300">Priority processing</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300">No ads</span>
                    </li>
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button
                    onClick={() => handleGetStarted('pro')}
                    className="w-full bg-red-600 hover:bg-red-700 text-white"
                  >
                    {user && profile?.subscription_tier === 'pro' ? 'Current Plan' : 'Start Free Trial'}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>

            {/* Enterprise Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card className="bg-gray-800 border-gray-700 h-full flex flex-col">
                <CardHeader>
                  <CardTitle className="text-white text-xl sm:text-2xl">Enterprise</CardTitle>
                  <CardDescription className="text-gray-400">For businesses</CardDescription>
                  <div className="mt-4">
                    <span className="text-3xl sm:text-4xl font-bold text-white">$49.99</span>
                    <span className="text-gray-400">/month</span>
                  </div>
                  <p className="text-sm text-gray-400 mt-2">or $509.99/year (save 15%)</p>
                </CardHeader>
                <CardContent className="flex-grow">
                  <ul className="space-y-3 text-sm sm:text-base">
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300">Everything in Pro</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300">API access</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300">Bulk processing</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300">Custom integrations</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300">Dedicated support</span>
                    </li>
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button
                    onClick={() => handleGetStarted('enterprise')}
                    variant="outline"
                    className="w-full border-gray-600 text-white hover:bg-gray-700"
                  >
                    Contact Sales
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          </div>

          <div className="text-center mt-8 sm:mt-12 text-sm text-gray-400">
            <p>All plans include a 7-day money-back guarantee. See our <Link to="/refund-policy" className="text-red-500 hover:text-red-400">Refund Policy</Link>.</p>
          </div>
        </motion.div>
      </section>

      {/* CTA Section */}
      <motion.div
        className="bg-gradient-to-r from-red-900/20 via-red-800/20 to-red-900/20 border-y border-red-900/50"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto px-4 sm:px-6 py-16 sm:py-20 text-center">
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Ready to Identify Your First Clip?
          </motion.h2>
          <motion.p
            className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Join thousands of movie lovers using ClipTrace to discover and rediscover their favorite films
          </motion.p>
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              onClick={() => handleGetStarted()}
              size="lg"
              className="bg-red-600 hover:bg-red-700 text-white text-lg px-8 py-6"
            >
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>
        </div>
      </motion.div>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-8">
        <motion.div
          className="container mx-auto px-4 sm:px-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Film className="h-6 w-6 text-red-600" />
              <span className="text-xl font-bold">ClipTrace</span>
            </div>

            <div className="text-gray-400 text-sm">
              © 2024 ClipTrace. All rights reserved.
            </div>

            <div className="flex gap-6 text-sm text-gray-400">
              <Link to="/privacy" className="hover:text-white transition-colors">Privacy</Link>
              <Link to="/terms" className="hover:text-white transition-colors">Terms</Link>
              <Link to="/refund-policy" className="hover:text-white transition-colors">Refunds</Link>
            </div>
          </div>
        </motion.div>
      </footer>

      {/* Auth Modal */}
      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          defaultMode={authMode}
        />
      )}
    </div>
  );
}