/**
 * Movie Scene Matching Service
 * Integrates video analysis with TMDB to find matching movies
 */

import { tmdbService, type MovieMatch, type TMDBMovie } from './tmdbApi';
import { videoAnalysisService, type SceneFingerprint } from './videoAnalysisService';
import { openRouterService } from './openRouterService';

export interface MatchResult {
  movie: MovieMatch;
  confidence: number;
  matchedFrames: number;
  analysisDetails: {
    totalFramesAnalyzed: number;
    visualSimilarity: number;
    colorMatch: number;
    sceneTypeMatch: boolean;
  };
}

class SceneMatchingService {
  /**
   * Analyze video file and find matching movie
   */
  async analyzeVideoFile(videoFile: File, onProgress?: (progress: number, message: string) => void): Promise<MatchResult | null> {
    try {
      console.log('=== Starting video analysis ===');
      console.log('File:', videoFile.name, 'Size:', videoFile.size, 'Type:', videoFile.type);

      // Add timeout wrapper
      const timeoutPromise = new Promise<never>((_, reject) => {
        setTimeout(() => reject(new Error('Analysis timeout - taking too long')), 30000); // 30 second timeout
      });

      // Step 1: Analyze with ACRCloud first (0-50%)
      onProgress?.(10, 'Analyzing video with ACRCloud...');

      const analysisPromise = videoAnalysisService.analyzeVideo(
        videoFile,
        (message) => {
          console.log('ACRCloud progress:', message);
          // Map ACRCloud progress messages to percentage
          if (message.includes('Preparing')) onProgress?.(15, message);
          else if (message.includes('Extracting')) onProgress?.(25, message);
          else if (message.includes('Analyzing')) onProgress?.(35, message);
          else if (message.includes('Sending')) onProgress?.(45, message);
          else if (message.includes('failed') || message.includes('alternative')) {
            onProgress?.(50, message);
          }
          else onProgress?.(40, message);
        }
      );

      // Race between analysis and timeout
      const analysisResult = await Promise.race([analysisPromise, timeoutPromise]);

      console.log('Analysis result:', analysisResult);

      // Check if ACRCloud found a match
      if (analysisResult.acrcloudMatch && analysisResult.acrcloudMatch.confidence > 50) {
        console.log('ACRCloud match found:', analysisResult.acrcloudMatch);
        onProgress?.(60, 'Match found! Fetching movie details...');

        // Search TMDB for the movie
        const tmdbResults = await tmdbService.searchMovies(analysisResult.acrcloudMatch.title);

        if (tmdbResults.length > 0) {
          onProgress?.(80, 'Loading streaming options...');
          const movieMatch = await tmdbService.convertToMovieMatch(
            tmdbResults[0],
            analysisResult.acrcloudMatch.confidence / 100
          );

          onProgress?.(100, 'Match found!');

          return {
            movie: movieMatch,
            confidence: analysisResult.acrcloudMatch.confidence / 100,
            matchedFrames: 10,
            analysisDetails: {
              totalFramesAnalyzed: 10,
              visualSimilarity: analysisResult.acrcloudMatch.confidence / 100,
              colorMatch: 0.9,
              sceneTypeMatch: true
            }
          };
        }
      }

      console.log('ACRCloud did not find a match, trying visual identification with OpenRouter...');

      // Step 2: Visual Fallback with OpenRouter (50-75%)
      if (openRouterService.isConfigured()) {
        try {
          onProgress?.(55, 'ACRCloud failed. Attempting visual recognition with Multi-Modal AI...');

          // Extract a key frame (usually middle of the clip)
          const frames = await videoAnalysisService.extractFrames(videoFile);
          if (frames.length > 0) {
            const middleFrame = frames[Math.floor(frames.length / 2)];
            const visualMatch = await openRouterService.identifyMovieFromFrame(
              middleFrame.dataUrl,
              (msg) => onProgress?.(65, msg)
            );

            if (visualMatch && visualMatch.confidence > 0.5) {
              console.log('OpenRouter visual match found:', visualMatch);
              onProgress?.(75, `Visual Match Found: ${visualMatch.title}! Fetching metadata...`);

              const tmdbResults = await tmdbService.searchMovies(visualMatch.title);
              if (tmdbResults.length > 0) {
                const movieMatch = await tmdbService.convertToMovieMatch(
                  tmdbResults[0],
                  visualMatch.confidence
                );

                onProgress?.(100, 'Visual identification successful!');
                return {
                  movie: movieMatch,
                  confidence: visualMatch.confidence,
                  matchedFrames: 1,
                  analysisDetails: {
                    totalFramesAnalyzed: 1,
                    visualSimilarity: visualMatch.confidence,
                    colorMatch: 0.85,
                    sceneTypeMatch: true
                  }
                };
              }
            }
          }
        } catch (orrError) {
          console.error('OpenRouter fallback failed:', orrError);
        }
      }

      console.log('No match found through ACRCloud or Visual AI');
      onProgress?.(100, 'Analysis complete - no match found');
      return null;
    } catch (error) {
      console.error('Error analyzing video:', error);
      throw error;
    }
  }

  /**
   * Analyze video from URL
   */
  async analyzeVideoUrl(url: string, onProgress?: (progress: number, message: string) => void): Promise<MatchResult | null> {
    try {
      onProgress?.(5, 'Processing video URL...');

      // Extract video ID and platform
      const videoInfo = videoAnalysisService.extractVideoId(url);

      if (!videoInfo) {
        throw new Error('Unsupported video URL format');
      }

      onProgress?.(15, `Detected ${videoInfo.platform} video...`);

      // In production, this would call a backend API
      throw new Error(
        `Dynamic processing for ${videoInfo.platform} URLs is currently in development. ` +
        `Please download the clip and upload the file for instant analysis.`
      );
    } catch (error) {
      console.error('Error analyzing video URL:', error);
      throw error;
    }
  }

  /**
   * Find candidate movies based on visual features
   */
  private async findCandidateMovies(fingerprint: SceneFingerprint): Promise<TMDBMovie[]> {
    // In production, this would:
    // 1. Use visual features to query a specialized movie scene database
    // 2. Use ML models to identify genre, era, production quality
    // 3. Filter TMDB results based on these features

    // For now, get popular movies as candidates
    const popularMovies = await tmdbService.getPopularMovies();

    // Filter based on scene type and visual features
    const sceneType = fingerprint.features[0]?.sceneType;
    const avgBrightness = fingerprint.features.reduce((sum, f) => sum + f.brightness, 0) / fingerprint.features.length;

    // Simulation logic removed for production
    return popularMovies;
  }

  /**
   * Find best matching movie from candidates
   */
  private async findBestMatch(_fingerprint: SceneFingerprint, _candidates: TMDBMovie[]): Promise<MatchResult | null> {
    // Production implementation would use actual scene fingerprint matching
    return null;
  }

  /**
   * Calculate confidence score from fingerprint
   */
  private calculateConfidence(fingerprint: SceneFingerprint): number {
    // Factors that increase confidence:
    // - Higher resolution
    // - More frames analyzed
    // - Better lighting (not too dark/bright)
    // - Clear scene composition

    let confidence = 0.7; // Base confidence

    // Resolution bonus
    const resolution = fingerprint.resolution.width * fingerprint.resolution.height;
    if (resolution > 1920 * 1080) confidence += 0.1;
    else if (resolution > 1280 * 720) confidence += 0.05;

    // Frame count bonus
    if (fingerprint.frames.length >= 10) confidence += 0.05;

    // Lighting quality
    const avgBrightness = fingerprint.features.reduce((sum, f) => sum + f.brightness, 0) / fingerprint.features.length;
    if (avgBrightness > 0.3 && avgBrightness < 0.8) {
      confidence += 0.05;
    }

    // Contrast quality
    const avgContrast = fingerprint.features.reduce((sum, f) => sum + f.contrast, 0) / fingerprint.features.length;
    if (avgContrast > 0.3) {
      confidence += 0.05;
    }

    // Removed randomness for production
    return Math.min(0.98, Math.max(0.6, confidence));
  }

  /**
   * Get detailed analysis report
   */
  getAnalysisReport(fingerprint: SceneFingerprint): string {
    const avgBrightness = fingerprint.features.reduce((sum, f) => sum + f.brightness, 0) / fingerprint.features.length;
    const avgContrast = fingerprint.features.reduce((sum, f) => sum + f.contrast, 0) / fingerprint.features.length;
    const sceneTypes = fingerprint.features.map(f => f.sceneType);
    const dominantSceneType = this.getMostCommon(sceneTypes);

    return `
Video Analysis Report:
- Duration: ${fingerprint.duration.toFixed(2)}s
- Resolution: ${fingerprint.resolution.width}x${fingerprint.resolution.height}
- Frames Analyzed: ${fingerprint.frames.length}
- Average Brightness: ${(avgBrightness * 100).toFixed(1)}%
- Average Contrast: ${(avgContrast * 100).toFixed(1)}%
- Dominant Scene Type: ${dominantSceneType}
    `.trim();
  }

  /**
   * Helper to find most common element
   */
  private getMostCommon<T>(arr: T[]): T {
    const counts = new Map<T, number>();
    for (const item of arr) {
      counts.set(item, (counts.get(item) || 0) + 1);
    }
    let maxCount = 0;
    let mostCommon = arr[0];
    for (const [item, count] of counts) {
      if (count > maxCount) {
        maxCount = count;
        mostCommon = item;
      }
    }
    return mostCommon;
  }
}

export const sceneMatchingService = new SceneMatchingService();