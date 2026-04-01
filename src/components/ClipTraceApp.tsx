import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Upload, History, ArrowLeft, User as UserIcon, Bookmark, AlertCircle, CheckCircle2, Sparkles } from 'lucide-react';
import ClipUpload from './ClipUpload';
import ResultsCard from './ResultsCard';
import WatchOptions from './WatchOptions';
import SearchHistory from './SearchHistory';
import AnalysisState from './AnalysisState';
import { tmdbService, type MovieMatch } from '@/services/tmdbApi';
import { sceneMatchingService, type MatchResult } from '@/services/sceneMatchingService';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';
import { openRouterService } from '@/services/openRouterService';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useNavigate } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';

import { urlVideoService } from '@/services/urlVideoService';
import TrendingFeed from './TrendingFeed';
import Watchlist from './Watchlist';
import { watchlistService, type WatchlistItem } from '@/services/watchlistService';

type AppState = 'upload' | 'analyzing' | 'results' | 'no-match' | 'error' | 'watch-options';

interface SearchHistoryItem {
  id: string;
  timestamp: Date;
  inputType: 'file' | 'url';
  inputName: string;
  result?: {
    movieTitle: string;
    year: number;
    poster: string;
    confidence: number;
  };
}

export default function ClipTraceApp() {
  const { user, profile, canAnalyzeClip, incrementUsage, signOut, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const [appState, setAppState] = useState<AppState>('upload');
  const [currentMatch, setCurrentMatch] = useState<MovieMatch | null>(null);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [analysisMessage, setAnalysisMessage] = useState('');
  const [searchHistory, setSearchHistory] = useState<SearchHistoryItem[]>([]);
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([]);
  const [activeTab, setActiveTab] = useState<string>('analyze');
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [useRealAnalysis, setUseRealAnalysis] = useState(true);
  const [acrcloudStatus, setAcrcloudStatus] = useState<'checking' | 'ready' | 'error' | null>(null);
  const [acrcloudError, setAcrcloudError] = useState<string | null>(null);
  const [openRouterStatus, setOpenRouterStatus] = useState<'ready' | 'missing' | null>(null);

  // Check API configurations on mount
  useEffect(() => {
    checkACRCloudConfig();
    checkOpenRouterConfig();
  }, []);

  const checkOpenRouterConfig = () => {
    if (openRouterService.isConfigured()) {
      setOpenRouterStatus('ready');
    } else {
      setOpenRouterStatus('missing');
    }
  };

  const checkACRCloudConfig = () => {
    setAcrcloudStatus('checking');

    const host = import.meta.env.VITE_ACRCLOUD_HOST;
    const accessKey = import.meta.env.VITE_ACRCLOUD_ACCESS_KEY;
    const accessSecret = import.meta.env.VITE_ACRCLOUD_ACCESS_SECRET;

    if (!host || !accessKey || !accessSecret) {
      setAcrcloudStatus('error');
      setAcrcloudError('ACRCloud credentials not configured. Using simulated analysis.');
      setUseRealAnalysis(false);
    } else {
      setAcrcloudStatus('ready');
      setAcrcloudError(null);
      setUseRealAnalysis(true);
    }
  };

  // Load search history and watchlist from Supabase
  useEffect(() => {
    if (user) {
      loadSearchHistory();
      fetchWatchlist();
    }
  }, [user]);

  const fetchWatchlist = async () => {
    if (!user) return;
    try {
      const items = await watchlistService.getWatchlist(user.id);
      setWatchlist(items);
    } catch (error) {
      console.error('Failed to load watchlist:', error);
    }
  };

  const loadSearchHistory = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('search_history')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) throw error;

      const historyItems: SearchHistoryItem[] = data.map((item) => ({
        id: item.id,
        timestamp: new Date(item.created_at),
        inputType: item.input_type as 'file' | 'url',
        inputName: item.input_name,
        result: item.movie_title ? {
          movieTitle: item.movie_title,
          year: item.movie_year || 0,
          poster: item.movie_poster || '',
          confidence: Number(item.confidence) || 0,
        } : undefined,
      }));

      setSearchHistory(historyItems);
    } catch (error) {
      console.error('Failed to load search history:', error);
    }
  };

  const saveToHistory = async (item: SearchHistoryItem, isPublic: boolean = true) => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('search_history')
        .insert({
          user_id: user.id,
          input_type: item.inputType,
          input_name: item.inputName,
          movie_title: item.result?.movieTitle,
          movie_year: item.result?.year,
          movie_poster: item.result?.poster,
          confidence: item.result?.confidence,
          is_public: isPublic,
        });

      if (error) throw error;

      // Reload history
      await loadSearchHistory();
    } catch (error) {
      console.error('Failed to save to history:', error);
    }
  };

  // Save search history to localStorage whenever it changes
  useEffect(() => {
    if (searchHistory.length > 0) {
      localStorage.setItem('cliptrace-history', JSON.stringify(searchHistory));
    }
  }, [searchHistory]);

  const handleAnalyze = async (input: File | string, isPublic: boolean = true) => {
    // Check usage limits
    if (!canAnalyzeClip()) {
      setAnalysisError('You have reached your monthly analysis limit. Please upgrade to continue.');
      return;
    }

    setAppState('analyzing');
    setAnalysisError(null);
    setAnalysisProgress(0);
    setAnalysisMessage('Preparing analysis...');

    try {
      let videoFile: File;

      // Handle URL input
      if (typeof input === 'string') {
        const videoInfo = urlVideoService.extractVideoInfo(input);

        if (!videoInfo) {
          throw new Error('Invalid video URL');
        }

        // Show informative message about URL processing
        setAnalysisMessage(`Detected ${videoInfo.platform} video. Processing URL...`);
        setAnalysisProgress(10);

        // For now, show a helpful error since we need backend support
        throw new Error(
          `Direct video download from ${videoInfo.platform} requires backend processing. ` +
          `\n\nTo analyze this video:\n` +
          `1. Download the video to your device\n` +
          `2. Upload it using the "Upload File" tab\n\n` +
          `Backend video download support coming soon!`
        );
      } else {
        videoFile = input;
      }

      // Increment usage count
      await incrementUsage();

      // Analyze the video
      const result = await sceneMatchingService.analyzeVideoFile(
        videoFile,
        (progress, message) => {
          setAnalysisProgress(progress);
          setAnalysisMessage(message);
        }
      );

      if (!result) {
        setAppState('upload');
        setAnalysisError('No matching movie found. Try a different clip or ensure it\'s from a well-known movie.');
        return;
      }

      // Save to history
      const historyItem: SearchHistoryItem = {
        id: Date.now().toString(),
        timestamp: new Date(),
        inputType: typeof input === 'string' ? 'url' : 'file',
        inputName: typeof input === 'string' ? 'URL Video' : input.name,
        result: {
          movieTitle: result.movie.title,
          year: parseInt(result.movie.year) || 0,
          poster: result.movie.poster,
          confidence: result.confidence,
        },
      };

      const updatedHistory = [historyItem, ...searchHistory];
      setSearchHistory(updatedHistory);
      localStorage.setItem('searchHistory', JSON.stringify(updatedHistory));

      setCurrentMatch(result.movie);
      setAppState('results');

      // Save to Supabase with privacy preference
      await saveToHistory(historyItem, isPublic);

      // Refresh watchlist in case it was modified
      fetchWatchlist();

      // Refresh profile to update usage count
      await refreshProfile();
    } catch (err: any) {
      console.error('Analysis error:', err);
      setAppState('upload');
      setAnalysisError(err.message || 'Failed to analyze video. Please try again.');
    }
  };

  const handleWatchOptions = () => {
    setAppState('watch-options');
  };

  const handleBackToResults = () => {
    setAppState('results');
  };

  const handleWatchlistRemove = async (tmdbId: number) => {
    if (!user) return;
    await watchlistService.removeFromWatchlist(user.id, tmdbId);
    setWatchlist(prev => prev.filter(item => item.tmdb_id !== tmdbId));
  };

  const handleWatchlistSelect = async (item: WatchlistItem) => {
    setAppState('analyzing');
    setAnalysisProgress(30);
    try {
      const movieData = await tmdbService.getMovieDetails(item.tmdb_id);
      const movieMatch = await tmdbService.convertToMovieMatch(movieData, 1.0);
      setCurrentMatch(movieMatch);
      setAppState('results');
    } catch (error) {
      console.error('Failed to load movie from watchlist:', error);
      setAppState('error');
    }
  };

  const handleTryAnother = () => {
    setAppState('upload');
    setCurrentMatch(null);
    setAnalysisProgress(0);
    setAnalysisMessage('');
    setAnalysisError(null);
    setActiveTab('analyze');
  };

  const handleRetry = () => {
    // Retry logic could be implemented here if needed
  };

  const handleClearHistory = async () => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('search_history')
        .delete()
        .eq('user_id', user.id);

      if (error) throw error;

      setSearchHistory([]);
    } catch (error) {
      console.error('Failed to clear history:', error);
    }
  };

  const handleDeleteHistoryItem = async (id: string) => {
    try {
      const { error } = await supabase
        .from('search_history')
        .delete()
        .eq('id', id);

      if (error) throw error;

      setSearchHistory(prev => prev.filter(item => item.id !== id));
    } catch (error) {
      console.error('Failed to delete history item:', error);
    }
  };

  const handleSelectHistoryItem = async (item: SearchHistoryItem) => {
    if (item.result) {
      try {
        // Create match from stored data
        setCurrentMatch({
          id: Date.now(), // Fallback ID
          title: item.result.movieTitle,
          year: item.result.year.toString(),
          poster: item.result.poster,
          timestamp: 'Previously found',
          confidence: item.result.confidence,
          genre: [],
          rating: 0,
          sceneDescription: 'Previously analyzed scene',
          overview: ''
        });
        setAppState('results');
        setActiveTab('analyze');
      } catch (error) {
        console.error('Error loading history item:', error);
      }
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const remainingAnalyses = profile?.subscription_tier === 'free'
    ? Math.max(0, 3 - (profile?.monthly_usage_count || 0))
    : null;

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-4 sm:px-6 py-4 sm:py-6 md:py-8">
        {/* Header with user info */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <UserIcon className="h-5 w-5 text-gray-400" />
            <span className="text-sm text-gray-400">{profile?.email}</span>
            <span className="px-2 py-1 bg-red-600/20 text-red-500 rounded text-xs uppercase">
              {profile?.subscription_tier}
            </span>
          </div>
          <Button
            variant="ghost"
            onClick={handleSignOut}
            className="text-gray-400 hover:text-white text-sm"
          >
            Sign Out
          </Button>
        </div>

        {/* API Status Alerts (Only show error states in production) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {acrcloudStatus === 'error' && (
            <Alert className="bg-red-900/20 border-red-900">
              <AlertDescription className="flex items-center gap-2 text-red-400 text-xs">
                <AlertCircle className="h-4 w-4" />
                <span>ACRCloud Configuration Error: Please check your environment variables.</span>
              </AlertDescription>
            </Alert>
          )}

          {openRouterStatus === 'missing' && (
            <Alert className="bg-yellow-900/20 border-yellow-900">
              <AlertDescription className="flex items-center gap-2 text-yellow-400 text-xs">
                <AlertCircle className="h-4 w-4" />
                <span>OpenRouter API Key Missing: Visual identification is disabled.</span>
              </AlertDescription>
            </Alert>
          )}
        </div>

        {/* Usage limit warning for free tier */}
        {profile?.subscription_tier === 'free' && remainingAnalyses !== null && (
          <Alert className="mb-6 bg-yellow-900/20 border-yellow-900">
            <AlertDescription className="text-yellow-400">
              {remainingAnalyses > 0
                ? `You have ${remainingAnalyses} analysis${remainingAnalyses === 1 ? '' : 'es'} remaining this month.`
                : 'You have reached your monthly limit. Upgrade to Pro for unlimited analyses!'
              }
              {remainingAnalyses === 0 && (
                <Button
                  onClick={() => navigate('/')}
                  className="ml-4 bg-red-600 hover:bg-red-700 text-white"
                  size="sm"
                >
                  Upgrade to Pro
                </Button>
              )}
            </AlertDescription>
          </Alert>
        )}

        {/* Navigation */}
        {(appState === 'results' || appState === 'watch-options') && (
          <div className="mb-4 sm:mb-6">
            <Button
              variant="ghost"
              onClick={appState === 'watch-options' ? handleBackToResults : handleTryAnother}
              className="text-gray-400 hover:text-white text-sm sm:text-base"
            >
              <ArrowLeft className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
              {appState === 'watch-options' ? 'Back to Results' : 'Try Another Clip'}
            </Button>
          </div>
        )}

        {/* Main Content */}
        {appState === 'upload' && (
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="flex justify-center mb-6 sm:mb-8">
              <TabsList className="bg-gray-800">
                <TabsTrigger value="analyze" className="text-white data-[state=active]:bg-red-600 text-xs sm:text-sm">
                  <Upload className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                  <span className="hidden xs:inline">Analyze Clip</span>
                  <span className="xs:hidden">Analyze</span>
                </TabsTrigger>
                <TabsTrigger value="history" className="text-white data-[state=active]:bg-red-600 text-xs sm:text-sm">
                  <History className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                  <span className="hidden xs:inline">History ({searchHistory.length})</span>
                  <span className="xs:hidden">({searchHistory.length})</span>
                </TabsTrigger>
                <TabsTrigger value="watchlist" className="text-white data-[state=active]:bg-red-600 text-xs sm:text-sm">
                  <Bookmark className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                  <span className="hidden xs:inline">Watchlist ({watchlist.length})</span>
                  <span className="xs:hidden">({watchlist.length})</span>
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="analyze">
              <ClipUpload onAnalyze={handleAnalyze} />
            </TabsContent>

            <TabsContent value="history">
              <SearchHistory
                history={searchHistory}
                onClearHistory={handleClearHistory}
                onSelectItem={handleSelectHistoryItem}
                onDeleteItem={handleDeleteHistoryItem}
              />
            </TabsContent>

            <TabsContent value="watchlist">
              <Watchlist
                items={watchlist}
                onRemove={handleWatchlistRemove}
                onSelect={handleWatchlistSelect}
              />
            </TabsContent>
          </Tabs>
        )}

        {appState === 'analyzing' && (
          <AnalysisState
            state="analyzing"
            progress={analysisProgress}
            message={analysisMessage}
          />
        )}

        {appState === 'no-match' && (
          <AnalysisState
            state="no-match"
            onRetry={handleRetry}
            onTryAnother={handleTryAnother}
          />
        )}

        {appState === 'error' && (
          <AnalysisState
            state="error"
            error={analysisError || "Failed to process the video. Please try again."}
            onRetry={handleRetry}
            onTryAnother={handleTryAnother}
          />
        )}

        {appState === 'results' && currentMatch && (
          <ResultsCard
            match={currentMatch}
            onWatchOptions={handleWatchOptions}
          />
        )}

        {appState === 'watch-options' && currentMatch && (
          <WatchOptions
            movieTitle={currentMatch.title}
            movieId={currentMatch.id.toString()}
            onClose={handleBackToResults}
          />
        )}

        {/* Trending Global Feed */}
        <div className="mt-12 sm:mt-16 border-t border-gray-800 pt-8">
          <TrendingFeed />
        </div>
      </div>
    </div>
  );
}