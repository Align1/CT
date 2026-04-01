import { ExternalLink, Tv, Smartphone, Monitor, DollarSign } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useState, useEffect } from 'react';
import { tmdbService, type StreamingPlatform } from '@/services/tmdbApi';

interface WatchOptionsProps {
  movieTitle: string;
  movieId: string;
  platforms?: StreamingPlatform[];
  onClose: () => void;
}

export default function WatchOptions({ 
  movieTitle,
  movieId,
  platforms,
  onClose 
}: WatchOptionsProps) {
  const [streamingPlatforms, setStreamingPlatforms] = useState<StreamingPlatform[]>(platforms || []);
  const [loading, setLoading] = useState(!platforms);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!platforms) {
      loadWatchProviders();
    }
  }, [movieId, platforms]);

  const loadWatchProviders = async () => {
    try {
      setLoading(true);
      setError(null);
      const watchProvider = await tmdbService.getWatchProviders(parseInt(movieId));
      const convertedPlatforms = tmdbService.convertToStreamingPlatforms(watchProvider);
      setStreamingPlatforms(convertedPlatforms);
    } catch (err) {
      console.error('Error loading watch providers:', err);
      setError('Unable to load streaming options');
      setStreamingPlatforms(tmdbService.convertToStreamingPlatforms(null));
    } finally {
      setLoading(false);
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'subscription': return <Tv className="h-3 w-3 sm:h-4 sm:w-4" />;
      case 'rent': return <Smartphone className="h-3 w-3 sm:h-4 sm:w-4" />;
      case 'buy': return <Monitor className="h-3 w-3 sm:h-4 sm:w-4" />;
      case 'free': return <DollarSign className="h-3 w-3 sm:h-4 sm:w-4" />;
      default: return <Tv className="h-3 w-3 sm:h-4 sm:w-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'subscription': return 'bg-blue-600';
      case 'rent': return 'bg-orange-600';
      case 'buy': return 'bg-green-600';
      case 'free': return 'bg-purple-600';
      default: return 'bg-gray-600';
    }
  };

  const groupedPlatforms = streamingPlatforms.reduce((acc, platform) => {
    if (!acc[platform.type]) acc[platform.type] = [];
    acc[platform.type].push(platform);
    return acc;
  }, {} as Record<string, StreamingPlatform[]>);

  if (loading) {
    return (
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 bg-black">
        <Card className="bg-gray-900 border-gray-700">
          <CardHeader className="px-4 sm:px-6">
            <div className="flex items-start sm:items-center justify-between gap-2">
              <CardTitle className="text-lg sm:text-xl md:text-2xl text-white pr-2">
                Where to Watch "{movieTitle}"
              </CardTitle>
              <Button
                variant="ghost"
                onClick={onClose}
                className="text-gray-400 hover:text-white shrink-0 h-8 w-8 p-0"
              >
                ✕
              </Button>
            </div>
          </CardHeader>
          <CardContent className="px-4 sm:px-6 py-8 text-center">
            <div className="flex items-center justify-center space-x-2 text-gray-400">
              <Tv className="h-6 w-6 animate-pulse" />
              <p>Loading streaming options...</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 bg-black">
      <Card className="bg-gray-900 border-gray-700">
        <CardHeader className="px-4 sm:px-6">
          <div className="flex items-start sm:items-center justify-between gap-2">
            <CardTitle className="text-lg sm:text-xl md:text-2xl text-white pr-2">
              Where to Watch "{movieTitle}"
            </CardTitle>
            <Button
              variant="ghost"
              onClick={onClose}
              className="text-gray-400 hover:text-white shrink-0 h-8 w-8 p-0"
            >
              ✕
            </Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-4 sm:space-y-6 px-4 sm:px-6">
          {error && (
            <div className="bg-yellow-900/20 border border-yellow-600 rounded-lg p-3 text-yellow-400 text-sm">
              {error}
            </div>
          )}

          {Object.keys(groupedPlatforms).length === 0 ? (
            <div className="text-center py-8">
              <Tv className="h-12 w-12 text-gray-500 mx-auto mb-3" />
              <p className="text-gray-400">No streaming options available for this movie in your region.</p>
              <p className="text-gray-500 text-sm mt-2">Try searching on your favorite streaming platforms.</p>
            </div>
          ) : (
            <>
              {Object.entries(groupedPlatforms).map(([type, typePlatforms]) => (
                <div key={type}>
                  <div className="flex items-center mb-3 sm:mb-4">
                    {getTypeIcon(type)}
                    <h3 className="text-base sm:text-lg font-semibold text-white ml-2 capitalize">
                      {type === 'subscription' ? 'Streaming Services' : 
                       type === 'rent' ? 'Rent' :
                       type === 'buy' ? 'Purchase' : 'Free with Ads'}
                    </h3>
                  </div>

                  <div className="grid gap-2 sm:gap-3">
                    {typePlatforms.map((platform) => (
                      <div
                        key={platform.name}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 sm:p-4 bg-gray-800 rounded-lg hover:bg-gray-750 transition-colors"
                      >
                        <div className="flex items-center space-x-3 sm:space-x-4">
                          <img
                            src={platform.logo}
                            alt={platform.name}
                            className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg object-cover shrink-0"
                          />
                          <div className="min-w-0">
                            <h4 className="text-white font-medium text-sm sm:text-base truncate">{platform.name}</h4>
                            <div className="flex items-center flex-wrap gap-1 sm:gap-2 mt-1">
                              <Badge 
                                className={`${getTypeColor(platform.type)} text-white text-xs`}
                              >
                                {platform.type}
                              </Badge>
                              {platform.quality.map((q) => (
                                <Badge key={q} variant="outline" className="text-xs border-gray-600 text-gray-300">
                                  {q}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between sm:justify-end space-x-3 sm:space-x-3">
                          {platform.price && (
                            <span className="text-base sm:text-lg font-semibold text-green-400">
                              {platform.price}
                            </span>
                          )}
                          <Button
                            onClick={() => window.open(platform.url, '_blank')}
                            className="bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm"
                            size="sm"
                          >
                            <ExternalLink className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                            <span className="hidden xs:inline">Watch Now</span>
                            <span className="xs:hidden">Watch</span>
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {type !== Object.keys(groupedPlatforms)[Object.keys(groupedPlatforms).length - 1] && (
                    <Separator className="mt-4 sm:mt-6 bg-gray-700" />
                  )}
                </div>
              ))}
            </>
          )}

          <div className="bg-gray-800 rounded-lg p-3 sm:p-4 mt-4 sm:mt-6">
            <p className="text-gray-300 text-xs sm:text-sm text-center">
              Streaming data provided by TMDB. Availability may vary by region. Prices are estimates.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}