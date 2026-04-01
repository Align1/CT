import { Loader2, AlertCircle, RefreshCw, Film, TrendingUp, Zap } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { motion, AnimatePresence } from 'framer-motion';

interface AnalysisStateProps {
  state: 'analyzing' | 'no-match' | 'error';
  progress?: number;
  message?: string;
  error?: string;
  onRetry?: () => void;
  onTryAnother?: () => void;
}

export default function AnalysisState({ 
  state, 
  progress = 0,
  message,
  error, 
  onRetry, 
  onTryAnother 
}: AnalysisStateProps) {
  const getProgressMessage = (progress: number) => {
    if (message) return message;
    
    if (progress < 20) return 'Uploading and processing video...';
    if (progress < 40) return 'Extracting key frames...';
    if (progress < 60) return 'Analyzing visual features...';
    if (progress < 80) return 'Searching TMDB database...';
    if (progress < 95) return 'Matching movie scenes...';
    return 'Finalizing results...';
  };

  if (state === 'analyzing') {
    return (
      <div className="w-full max-w-2xl mx-auto px-4 sm:px-6 bg-black">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="bg-gray-900 border-gray-700 shadow-2xl">
            <CardContent className="p-6 sm:p-8 text-center">
              <motion.div 
                className="flex items-center justify-center mb-4"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  <Film className="h-6 w-6 sm:h-8 sm:w-8 text-red-500 mr-2 sm:mr-3" />
                </motion.div>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                >
                  <Loader2 className="h-10 w-10 sm:h-12 sm:w-12 text-red-500" />
                </motion.div>
              </motion.div>
              
              <motion.h3 
                className="text-lg sm:text-xl text-white mb-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                Analyzing Your Clip
              </motion.h3>
              
              <motion.p 
                className="text-gray-400 text-sm sm:text-base mb-6 px-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                Using advanced video analysis and AI to identify the movie...
              </motion.p>
              
              <div className="space-y-3">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.5 }}
                  style={{ transformOrigin: "left" }}
                >
                  <Progress value={progress} className="w-full h-3" />
                </motion.div>
                
                <AnimatePresence mode="wait">
                  <motion.p 
                    key={message || progress}
                    className="text-xs sm:text-sm text-gray-400 px-2"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    {getProgressMessage(progress)}
                  </motion.p>
                </AnimatePresence>
                
                <motion.p 
                  className="text-xs text-gray-500"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {Math.round(progress)}% complete
                </motion.p>
              </div>

              <motion.div 
                className="mt-6 bg-gray-800 rounded-lg p-3 flex items-center justify-center gap-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <Zap className="h-4 w-4 text-yellow-500" />
                </motion.div>
                <p className="text-xs text-gray-400">
                  Powered by real-time video analysis & TMDB
                </p>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  if (state === 'no-match') {
    return (
      <div className="w-full max-w-2xl mx-auto px-4 sm:px-6 bg-black">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="bg-gray-900 border-gray-700 shadow-2xl">
            <CardContent className="p-6 sm:p-8 text-center">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <AlertCircle className="h-10 w-10 sm:h-12 sm:w-12 text-yellow-500 mx-auto mb-4" />
              </motion.div>
              
              <motion.h3 
                className="text-lg sm:text-xl text-white mb-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                No Match Found
              </motion.h3>
              
              <motion.p 
                className="text-gray-400 text-sm sm:text-base mb-6 px-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                We couldn't identify this clip in the TMDB movie database. This could be from a TV show, 
                a very recent movie, an independent film, or the clip quality might be too low.
              </motion.p>
              
              <div className="space-y-3">
                <motion.div 
                  className="bg-gray-800 rounded-lg p-3 sm:p-4 text-left"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <h4 className="text-white font-medium mb-2 text-sm sm:text-base flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-red-500" />
                    Try these suggestions:
                  </h4>
                  <ul className="text-gray-300 text-xs sm:text-sm space-y-1">
                    <li>• Use a clearer, higher quality clip</li>
                    <li>• Try a different scene from the same movie</li>
                    <li>• Make sure the clip shows faces or distinctive scenes</li>
                    <li>• Avoid clips with heavy filters or effects</li>
                    <li>• Check if it's from a mainstream theatrical release</li>
                  </ul>
                </motion.div>
                
                <motion.div 
                  className="flex flex-col sm:flex-row gap-2 sm:gap-3"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  {onRetry && (
                    <motion.div className="flex-1" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button
                        onClick={onRetry}
                        variant="outline"
                        className="w-full border-gray-600 text-gray-300 hover:bg-gray-800 text-sm"
                      >
                        <RefreshCw className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                        Try Again
                      </Button>
                    </motion.div>
                  )}
                  {onTryAnother && (
                    <motion.div className="flex-1" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button
                        onClick={onTryAnother}
                        className="w-full bg-red-600 hover:bg-red-700 text-white text-sm"
                      >
                        Try Another Clip
                      </Button>
                    </motion.div>
                  )}
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  if (state === 'error') {
    return (
      <div className="w-full max-w-2xl mx-auto px-4 sm:px-6 bg-black">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="bg-gray-900 border-gray-700 shadow-2xl">
            <CardContent className="p-6 sm:p-8 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.2, 1] }}
                transition={{ duration: 0.5 }}
              >
                <AlertCircle className="h-10 w-10 sm:h-12 sm:w-12 text-red-500 mx-auto mb-4" />
              </motion.div>
              
              <motion.h3 
                className="text-lg sm:text-xl text-white mb-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                Analysis Failed
              </motion.h3>
              
              <motion.p 
                className="text-gray-400 text-sm sm:text-base mb-4 px-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                {error || 'Something went wrong while analyzing your clip. Please check your internet connection and try again.'}
              </motion.p>
              
              <motion.div 
                className="bg-gray-800 rounded-lg p-3 sm:p-4 mb-4"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                whileHover={{ scale: 1.02 }}
              >
                <p className="text-gray-300 text-xs sm:text-sm mb-2">
                  This could be due to:
                </p>
                <ul className="text-gray-400 text-xs space-y-1">
                  <li>• Network connectivity issues</li>
                  <li>• TMDB API rate limits</li>
                  <li>• Unsupported video format</li>
                  <li>• Server maintenance</li>
                </ul>
              </motion.div>
              
              <motion.div 
                className="flex flex-col sm:flex-row gap-2 sm:gap-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                {onRetry && (
                  <motion.div className="flex-1" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      onClick={onRetry}
                      variant="outline"
                      className="w-full border-gray-600 text-gray-300 hover:bg-gray-800 text-sm"
                    >
                      <RefreshCw className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                      Retry Analysis
                    </Button>
                  </motion.div>
                )}
                {onTryAnother && (
                  <motion.div className="flex-1" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      onClick={onTryAnother}
                      className="w-full bg-red-600 hover:bg-red-700 text-white text-sm"
                    >
                      Try Different Clip
                    </Button>
                  </motion.div>
                )}
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return null;
}