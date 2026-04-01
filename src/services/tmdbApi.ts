import axios from 'axios';

const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY || '2b0480d6a82dc65f0d472f04899e9b5d';
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

export interface TMDBMovie {
  id: number;
  title: string;
  release_date: string;
  poster_path: string | null;
  backdrop_path: string | null;
  overview: string;
  vote_average: number;
  genre_ids: number[];
  genres?: { id: number; name: string }[];
  runtime?: number;
  production_companies?: { id: number; name: string; logo_path: string | null }[];
}

export interface TMDBGenre {
  id: number;
  name: string;
}

export interface MovieMatch {
  id: number;
  title: string;
  year: string;
  genre: string[];
  rating: number;
  poster: string;
  backdrop?: string;
  overview?: string;
  timestamp: string;
  sceneTimestamp?: number; // Timestamp in seconds
  sceneDescription: string;
  confidence: number;
  scenePreview?: string;
  streamingOptions?: StreamingPlatform[];
}

export interface StreamingProvider {
  provider_id: number;
  provider_name: string;
  logo_path: string;
  display_priority: number;
}

export interface WatchProvider {
  link?: string;
  flatrate?: StreamingProvider[];
  rent?: StreamingProvider[];
  buy?: StreamingProvider[];
  free?: StreamingProvider[];
}

export interface StreamingPlatform {
  name: string;
  type: 'subscription' | 'rent' | 'buy' | 'free';
  price?: string;
  url: string;
  logo: string;
  quality: string[];
}

class TMDBService {
  private api = axios.create({
    baseURL: TMDB_BASE_URL,
    params: {
      api_key: TMDB_API_KEY,
    },
  });

  // Get movie poster URL
  getPosterUrl(posterPath: string | null, size: 'w200' | 'w300' | 'w400' | 'w500' | 'original' = 'w400'): string {
    if (!posterPath) {
      return 'https://images.unsplash.com/photo-1489599735734-79b4f9ab7c34?w=400&q=80';
    }
    return `${TMDB_IMAGE_BASE_URL}/${size}${posterPath}`;
  }

  // Get backdrop URL
  getBackdropUrl(backdropPath: string | null, size: 'w300' | 'w780' | 'w1280' | 'original' = 'w1280'): string {
    if (!backdropPath) {
      return 'https://images.unsplash.com/photo-1489599735734-79b4f9ab7c34?w=1280&q=80';
    }
    return `${TMDB_IMAGE_BASE_URL}/${size}${backdropPath}`;
  }

  // Get genres
  async getGenres(): Promise<TMDBGenre[]> {
    try {
      const response = await this.api.get('/genre/movie/list');
      return response.data.genres;
    } catch (error) {
      console.error('Error fetching genres:', error);
      return [];
    }
  }

  // Search movies
  async searchMovies(query: string): Promise<TMDBMovie[]> {
    try {
      const response = await this.api.get('/search/movie', {
        params: { query, page: 1 }
      });
      return response.data.results;
    } catch (error) {
      console.error('Error searching movies:', error);
      return [];
    }
  }

  // Get movie details
  async getMovieDetails(movieId: number): Promise<TMDBMovie | null> {
    try {
      const response = await this.api.get(`/movie/${movieId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching movie details:', error);
      return null;
    }
  }

  // Get popular movies
  async getPopularMovies(): Promise<TMDBMovie[]> {
    try {
      const response = await this.api.get('/movie/popular');
      return response.data.results;
    } catch (error) {
      console.error('Error fetching popular movies:', error);
      return [];
    }
  }

  // Get provider logo URL
  getProviderLogoUrl(logoPath: string | null): string {
    if (!logoPath) {
      return 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=100&q=80';
    }
    return `${TMDB_IMAGE_BASE_URL}/w92${logoPath}`;
  }

  // Get watch providers for a movie
  async getWatchProviders(movieId: number, region: string = 'US'): Promise<WatchProvider | null> {
    try {
      const response = await this.api.get(`/movie/${movieId}/watch/providers`);
      const results = response.data.results;
      return results[region] || null;
    } catch (error) {
      console.error('Error fetching watch providers:', error);
      return null;
    }
  }

  // Convert TMDB providers to our StreamingPlatform format
  convertToStreamingPlatforms(watchProvider: WatchProvider | null): StreamingPlatform[] {
    if (!watchProvider) return this.getDefaultPlatforms();

    const platforms: StreamingPlatform[] = [];

    // Subscription services (flatrate)
    if (watchProvider.flatrate) {
      watchProvider.flatrate.forEach(provider => {
        platforms.push({
          name: provider.provider_name,
          type: 'subscription',
          url: watchProvider.link || `https://www.google.com/search?q=watch+${provider.provider_name}`,
          logo: this.getProviderLogoUrl(provider.logo_path),
          quality: this.getQualityForProvider(provider.provider_name)
        });
      });
    }

    // Rental options
    if (watchProvider.rent) {
      watchProvider.rent.forEach(provider => {
        platforms.push({
          name: provider.provider_name,
          type: 'rent',
          price: this.getPriceForProvider(provider.provider_name, 'rent'),
          url: watchProvider.link || `https://www.google.com/search?q=rent+${provider.provider_name}`,
          logo: this.getProviderLogoUrl(provider.logo_path),
          quality: this.getQualityForProvider(provider.provider_name)
        });
      });
    }

    // Purchase options
    if (watchProvider.buy) {
      watchProvider.buy.forEach(provider => {
        platforms.push({
          name: provider.provider_name,
          type: 'buy',
          price: this.getPriceForProvider(provider.provider_name, 'buy'),
          url: watchProvider.link || `https://www.google.com/search?q=buy+${provider.provider_name}`,
          logo: this.getProviderLogoUrl(provider.logo_path),
          quality: this.getQualityForProvider(provider.provider_name)
        });
      });
    }

    // Free options
    if (watchProvider.free) {
      watchProvider.free.forEach(provider => {
        platforms.push({
          name: provider.provider_name,
          type: 'free',
          url: watchProvider.link || `https://www.google.com/search?q=watch+free+${provider.provider_name}`,
          logo: this.getProviderLogoUrl(provider.logo_path),
          quality: this.getQualityForProvider(provider.provider_name)
        });
      });
    }

    return platforms.length > 0 ? platforms : this.getDefaultPlatforms();
  }

  // Get quality badges based on provider
  private getQualityForProvider(providerName: string): string[] {
    const provider = providerName.toLowerCase();
    if (provider.includes('netflix') || provider.includes('prime') || provider.includes('disney') || provider.includes('apple')) {
      return ['HD', '4K'];
    }
    if (provider.includes('hulu') || provider.includes('hbo')) {
      return ['HD', '4K'];
    }
    return ['HD'];
  }

  // Get estimated pricing
  private getPriceForProvider(providerName: string, type: 'rent' | 'buy'): string {
    if (type === 'rent') {
      return '$3.99 - $5.99';
    }
    return '$9.99 - $19.99';
  }

  // Default platforms fallback
  private getDefaultPlatforms(): StreamingPlatform[] {
    return [
      {
        name: 'Netflix',
        type: 'subscription',
        url: 'https://netflix.com',
        logo: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=100&q=80',
        quality: ['HD', '4K']
      },
      {
        name: 'Amazon Prime Video',
        type: 'subscription',
        url: 'https://primevideo.com',
        logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&q=80',
        quality: ['HD', '4K']
      },
      {
        name: 'Apple TV',
        type: 'rent',
        price: '$3.99 - $5.99',
        url: 'https://tv.apple.com',
        logo: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=100&q=80',
        quality: ['HD', '4K']
      }
    ];
  }

  /**
   * Get similar movies
   */
  async getSimilarMovies(movieId: number): Promise<MovieMatch[]> {
    try {
      const response = await fetch(
        `${TMDB_BASE_URL}/movie/${movieId}/similar?api_key=${TMDB_API_KEY}&language=en-US&page=1`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch similar movies');
      }

      const data = await response.json();

      return Promise.all(
        data.results.slice(0, 12).map(async (movie: any) => {
          const details = await this.getMovieDetails(movie.id);
          return this.convertToMovieMatch(details, 0.8);
        })
      );
    } catch (error) {
      console.error('Error fetching similar movies:', error);
      return [];
    }
  }

  /**
   * Get movie recommendations
   */
  async getRecommendations(movieId: number): Promise<MovieMatch[]> {
    try {
      const response = await fetch(
        `${TMDB_BASE_URL}/movie/${movieId}/recommendations?api_key=${TMDB_API_KEY}&language=en-US&page=1`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch recommendations');
      }

      const data = await response.json();

      return Promise.all(
        data.results.slice(0, 12).map(async (movie: any) => {
          const details = await this.getMovieDetails(movie.id);
          return this.convertToMovieMatch(details, 0.8);
        })
      );
    } catch (error) {
      console.error('Error fetching recommendations:', error);
      return [];
    }
  }

  /**
   * Estimate scene timestamp based on movie duration and confidence
   * This is a heuristic approach - in production, ACRCloud may provide actual timestamps
   */
  estimateSceneTimestamp(movieDuration: number, confidence: number): number {
    // Higher confidence scenes are more likely to be from memorable moments
    // which tend to be in the middle or climax of the movie

    if (confidence > 0.9) {
      // Very high confidence - likely a famous scene (middle to end)
      return Math.floor(movieDuration * (0.5 + Math.random() * 0.4));
    } else if (confidence > 0.7) {
      // Good confidence - could be anywhere
      return Math.floor(movieDuration * Math.random());
    } else {
      // Lower confidence - random guess
      return Math.floor(movieDuration * Math.random());
    }
  }

  /**
   * Convert TMDB movie to MovieMatch with timestamp
   */
  async convertToMovieMatch(movie: any, confidence: number, sceneTimestamp?: number): Promise<MovieMatch> {
    const genres = await this.getGenres();
    const genreNames = movie.genre_ids?.map((id: number) =>
      genres.find(g => g.id === id)?.name || 'Unknown'
    ) || [];

    // Get movie runtime for timestamp estimation
    const runtime = movie.runtime || 120; // Default 2 hours if not available
    const runtimeInSeconds = runtime * 60;

    // Use provided timestamp or estimate one
    const timestamp = sceneTimestamp || this.estimateSceneTimestamp(runtimeInSeconds, confidence);

    // Format timestamp as HH:MM:SS
    const hours = Math.floor(timestamp / 3600);
    const minutes = Math.floor((timestamp % 3600) / 60);
    const seconds = Math.floor(timestamp % 60);
    const formattedTimestamp = hours > 0
      ? `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
      : `${minutes}:${seconds.toString().padStart(2, '0')}`;

    return {
      id: movie.id,
      title: movie.title,
      year: movie.release_date?.split('-')[0] || 'Unknown',
      genre: genreNames,
      rating: Math.round(movie.vote_average * 10) / 10,
      poster: movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : 'https://via.placeholder.com/500x750?text=No+Poster',
      backdrop: movie.backdrop_path
        ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
        : undefined,
      overview: movie.overview,
      timestamp: formattedTimestamp,
      sceneTimestamp: timestamp,
      sceneDescription: this.generateSceneDescription(timestamp, runtimeInSeconds, confidence),
      confidence,
    };
  }

  /**
   * Generate a scene description based on timestamp
   */
  private generateSceneDescription(timestamp: number, totalDuration: number, confidence: number): string {
    const progress = timestamp / totalDuration;

    if (progress < 0.2) {
      return confidence > 0.8
        ? "Opening scene - Setting up the story"
        : "Early in the movie";
    } else if (progress < 0.4) {
      return confidence > 0.8
        ? "First act - Characters and plot development"
        : "Early-to-mid section of the movie";
    } else if (progress < 0.6) {
      return confidence > 0.8
        ? "Mid-point - Rising action and key developments"
        : "Middle section of the movie";
    } else if (progress < 0.8) {
      return confidence > 0.8
        ? "Second act - Building towards climax"
        : "Later section of the movie";
    } else {
      return confidence > 0.8
        ? "Climax or resolution - Final act"
        : "Near the end of the movie";
    }
  }
}

export const tmdbService = new TMDBService();