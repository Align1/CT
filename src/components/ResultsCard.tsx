import { Clock, Star, Play, ExternalLink, Info, Film, Loader2, Bookmark, BookmarkCheck } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { MovieMatch } from '@/services/tmdbApi';
import { useAuth } from '@/contexts/AuthContext';
import { watchlistService } from '@/services/watchlistService';
import { toast } from '@/components/ui/use-toast';

interface ResultsCardProps {
  match: MovieMatch;
  onWatchOptions: () => void;
}

export default function ResultsCard({ match, onWatchOptions }: ResultsCardProps) {
  const { user } = useAuth();
  const [similarMovies, setSimilarMovies] = useState<MovieMatch[]>([]);
  const [loadingSimilar, setLoadingSimilar] = useState(false);
  const [isInWatchlist, setIsInWatchlist] = useState(false);
  const [updatingWatchlist, setUpdatingWatchlist] = useState(false);

  // Check if movie is in watchlist on mount
  useEffect(() => {
    if (user && match.id) {
      watchlistService.isInWatchlist(user.id, match.id).then(setIsInWatchlist);
    }
    loadSimilarMovies();
  }, [match.id, user]);

  const loadSimilarMovies = async () => {
    if (!match.id) return;

    setLoadingSimilar(true);
    try {
      const { tmdbService } = await import('@/services/tmdbApi');
      const similar = await tmdbService.getSimilarMovies(match.id);
      setSimilarMovies(similar.slice(0, 6)); // Show top 6
    } catch (error) {
      console.error('Failed to load similar movies:', error);
    } finally {
      setLoadingSimilar(false);
    }
  };

  const formatTimestamp = (seconds?: number): string => {
    if (!seconds) return match.timestamp;

    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleWatchlist = async () => {
    if (!user) {
      toast({
        title: "Login Required",
        description: "Please sign in to save movies to your watchlist.",
        variant: "destructive",
      });
      return;
    }

    setUpdatingWatchlist(true);
    try {
      if (isInWatchlist) {
        await watchlistService.removeFromWatchlist(user.id, match.id);
        setIsInWatchlist(false);
        toast({
          title: "Removed from watchlist",
          description: `${match.title} has been removed.`,
        });
      } else {
        await watchlistService.addToWatchlist(user.id, match);
        setIsInWatchlist(true);
        toast({
          title: "Added to watchlist",
          description: `${match.title} is now in your list!`,
        });
      }
    } catch (error) {
      console.error('Watchlist toggle error:', error);
    } finally {
      setUpdatingWatchlist(false);
    }
  };

  return (
    <motion.div
      className="w-full max-w-6xl mx-auto px-4 sm:px-6 bg-black"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Card className="bg-gray-900 border-gray-700 overflow-hidden shadow-2xl">
        <CardHeader className="pb-3 sm:pb-4 px-4 sm:px-6">
          <motion.div
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <CardTitle className="text-xl sm:text-2xl text-white flex items-center">
              <motion.span
                className="text-green-500 mr-2"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.3 }}
              >
                ✓
              </motion.span>
              Match Found
            </CardTitle>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.4 }}
            >
              <Badge variant="secondary" className="bg-green-600 text-white text-xs sm:text-sm w-fit">
                {Math.round(match.confidence * 100)}% confidence
              </Badge>
            </motion.div>
          </motion.div>
        </CardHeader>

        <CardContent className="space-y-4 sm:space-y-6 px-4 sm:px-6 pb-4 sm:pb-6">
          {/* Backdrop Image */}
          {match.backdrop && (
            <motion.div
              className="relative w-full h-48 sm:h-64 md:h-80 rounded-lg overflow-hidden"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
            >
              <img
                src={match.backdrop}
                alt={`${match.title} backdrop`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <motion.div
                className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-1 sm:mb-2">
                  {match.title}
                </h2>
                <div className="flex items-center space-x-3 sm:space-x-4 text-gray-200 text-sm sm:text-base">
                  <span>{match.year}</span>
                  <div className="flex items-center">
                    <Star className="h-3 w-3 sm:h-4 sm:w-4 text-yellow-500 mr-1" />
                    <span>{match.rating}/10</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}

          <motion.div
            className="grid grid-cols-1 md:grid-cols-4 gap-4 sm:gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {/* Movie Poster */}
            <motion.div
              className="space-y-4 flex md:block justify-center"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <motion.div
                className="relative group w-48 sm:w-full"
                whileHover={{ scale: 1.05, rotate: 2 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src={match.poster}
                  alt={`${match.title} poster`}
                  className="w-full rounded-lg shadow-lg transition-transform"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                  <Play className="h-10 w-10 sm:h-12 sm:w-12 text-white" />
                </div>
              </motion.div>

              {match.scenePreview && (
                <motion.div
                  className="relative hidden md:block"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                >
                  <video
                    src={match.scenePreview}
                    className="w-full rounded-lg"
                    controls
                    muted
                    poster={match.poster}
                  />
                  <div className="absolute top-2 left-2">
                    <Badge className="bg-red-600 text-white text-xs">
                      Scene Preview
                    </Badge>
                  </div>
                </motion.div>
              )}
            </motion.div>

            {/* Movie Details */}
            <motion.div
              className="md:col-span-3 space-y-3 sm:space-y-4"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
            >
              {!match.backdrop && (
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                    {match.title}
                  </h2>
                  <div className="flex items-center space-x-3 sm:space-x-4 text-gray-300 text-sm sm:text-base">
                    <span>{match.year}</span>
                    <div className="flex items-center">
                      <Star className="h-3 w-3 sm:h-4 sm:w-4 text-yellow-500 mr-1" />
                      <span>{match.rating}/10</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Genres */}
              <div className="flex flex-wrap gap-2">
                {match.genre.map((g) => (
                  <Badge key={g} variant="outline" className="text-gray-300 border-gray-600 text-xs sm:text-sm">
                    {g}
                  </Badge>
                ))}
              </div>

              {/* Scene Information */}
              <motion.div
                className="bg-gray-800 rounded-lg p-3 sm:p-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center mb-2">
                  <Clock className="h-3 w-3 sm:h-4 sm:w-4 text-red-500 mr-2" />
                  <span className="text-white font-semibold text-sm sm:text-base">Scene Timestamp</span>
                </div>
                <p className="text-xl sm:text-2xl font-mono text-red-400 mb-2">
                  {formatTimestamp(match.sceneTimestamp)}
                </p>
                <p className="text-gray-300 text-xs sm:text-sm">
                  {match.sceneDescription}
                </p>
                {match.sceneTimestamp && (
                  <p className="text-gray-500 text-xs mt-2">
                    Approximately {Math.floor(match.sceneTimestamp / 60)} minutes into the movie
                  </p>
                )}
              </motion.div>

              {/* Movie Overview */}
              {match.overview && (
                <div className="bg-gray-800 rounded-lg p-3 sm:p-4">
                  <div className="flex items-center mb-2">
                    <Info className="h-3 w-3 sm:h-4 sm:w-4 text-blue-500 mr-2" />
                    <span className="text-white font-semibold text-sm sm:text-base">Movie Overview</span>
                  </div>
                  <ScrollArea className="h-16 sm:h-20">
                    <p className="text-gray-300 text-xs sm:text-sm leading-relaxed pr-4">
                      {match.overview}
                    </p>
                  </ScrollArea>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                <Button
                  onClick={onWatchOptions}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white text-sm sm:text-base"
                >
                  <ExternalLink className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                  Where to Watch
                </Button>
                <Button
                  variant="outline"
                  className={`flex-1 ${isInWatchlist ? 'border-red-500 bg-red-900/10 text-red-500' : 'border-gray-600 text-gray-300'} hover:bg-gray-800 text-sm sm:text-base`}
                  onClick={toggleWatchlist}
                  disabled={updatingWatchlist}
                >
                  {updatingWatchlist ? (
                    <Loader2 className="h-3 w-3 sm:h-4 sm:w-4 mr-2 animate-spin" />
                  ) : isInWatchlist ? (
                    <BookmarkCheck className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                  ) : (
                    <Bookmark className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                  )}
                  {isInWatchlist ? 'In Watchlist' : 'Save for Later'}
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-800 text-sm sm:text-base"
                  onClick={() => {
                    const shareText = `Found this movie scene! "${match.title}" (${match.year}) at ${formatTimestamp(match.sceneTimestamp)}`;
                    if (navigator.share) {
                      navigator.share({ title: 'ClipTrace Result', text: shareText });
                    } else {
                      navigator.clipboard.writeText(shareText);
                    }
                  }}
                >
                  Share Result
                </Button>
              </div>
            </motion.div>
          </motion.div>

          {/* Similar Movies Section */}
          <AnimatePresence>
            {similarMovies.length > 0 && (
              <motion.div
                className="border-t border-gray-700 pt-4 sm:pt-6"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h3 className="text-lg sm:text-xl font-semibold text-white mb-3 sm:mb-4 flex items-center">
                  <Film className="h-4 w-4 sm:h-5 sm:w-5 text-red-500 mr-2" />
                  Similar Movies You Might Like
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
                  {similarMovies.map((movie, index) => (
                    <motion.div
                      key={movie.id}
                      className="group cursor-pointer"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.05, y: -5 }}
                    >
                      <div className="relative overflow-hidden rounded-lg mb-2">
                        <img
                          src={movie.poster}
                          alt={movie.title}
                          className="w-full aspect-[2/3] object-cover transition-transform group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <div className="text-center p-2">
                            <div className="flex items-center justify-center mb-1">
                              <Star className="h-3 w-3 text-yellow-500 mr-1" />
                              <span className="text-white text-xs">{movie.rating}</span>
                            </div>
                            <p className="text-white text-xs">Click to search</p>
                          </div>
                        </div>
                      </div>
                      <p className="text-white text-xs sm:text-sm font-medium line-clamp-2">
                        {movie.title}
                      </p>
                      <p className="text-gray-400 text-xs">{movie.year}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {loadingSimilar && (
            <div className="border-t border-gray-700 pt-4 sm:pt-6">
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-6 w-6 text-red-500 animate-spin mr-2" />
                <span className="text-gray-400">Loading similar movies...</span>
              </div>
            </div>
          )}

          {/* TMDB Attribution */}
          <div className="text-center pt-3 sm:pt-4 border-t border-gray-700">
            <p className="text-gray-500 text-xs">
              Movie data provided by{' '}
              <a
                href="https://www.themoviedb.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300"
              >
                The Movie Database (TMDB)
              </a>
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}