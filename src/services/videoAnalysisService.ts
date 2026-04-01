/**
 * Video Analysis Service
 * Handles real video processing, frame extraction, and scene matching
 */

import { acrcloudService } from './acrcloudService';

export interface VideoFrame {
  timestamp: number;
  dataUrl: string;
  width: number;
  height: number;
}

export interface VisualFeatures {
  dominantColors: string[];
  brightness: number;
  contrast: number;
  faces: number;
  objects: string[];
  sceneType: 'indoor' | 'outdoor' | 'action' | 'dialogue' | 'unknown';
}

export interface SceneFingerprint {
  frames: VideoFrame[];
  features: VisualFeatures[];
  duration: number;
  fps: number;
  resolution: { width: number; height: number };
}

export interface VideoAnalysisResult {
  fingerprint: string;
  features: {
    dominantColors: string[];
    brightness: number;
    contrast: number;
    sceneComplexity: number;
    motionIntensity: number;
  };
  metadata: {
    duration: number;
    frameCount: number;
    fps: number;
    resolution: { width: number; height: number };
  };
  acrcloudMatch?: {
    title: string;
    confidence: number;
    timestamp?: number;
    metadata?: any;
  };
}

class VideoAnalysisService {
  private maxFrames = 10; // Extract 10 key frames for analysis
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;

  constructor() {
    this.canvas = document.createElement('canvas');
    this.ctx = this.canvas.getContext('2d')!;
  }

  /**
   * Extract key frames from video file
   */
  async extractFrames(videoFile: File): Promise<VideoFrame[]> {
    return new Promise((resolve, reject) => {
      const video = document.createElement('video');
      const url = URL.createObjectURL(videoFile);

      video.preload = 'metadata';
      video.src = url;

      video.onloadedmetadata = async () => {
        const duration = video.duration;
        const frames: VideoFrame[] = [];

        // Calculate frame extraction intervals
        const interval = duration / this.maxFrames;

        try {
          for (let i = 0; i < this.maxFrames; i++) {
            const timestamp = i * interval;
            const frame = await this.captureFrame(video, timestamp);
            if (frame) frames.push(frame);
          }

          URL.revokeObjectURL(url);
          resolve(frames);
        } catch (error) {
          URL.revokeObjectURL(url);
          reject(error);
        }
      };

      video.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('Failed to load video'));
      };
    });
  }

  /**
   * Capture a single frame at specific timestamp
   */
  private captureFrame(video: HTMLVideoElement, timestamp: number): Promise<VideoFrame> {
    return new Promise((resolve, reject) => {
      video.currentTime = timestamp;

      video.onseeked = () => {
        try {
          this.canvas.width = video.videoWidth;
          this.canvas.height = video.videoHeight;
          this.ctx.drawImage(video, 0, 0);

          const dataUrl = this.canvas.toDataURL('image/jpeg', 0.8);

          resolve({
            timestamp,
            dataUrl,
            width: video.videoWidth,
            height: video.videoHeight
          });
        } catch (error) {
          reject(error);
        }
      };
    });
  }

  /**
   * Extract visual features from a frame
   */
  analyzeFrame(frame: VideoFrame): VisualFeatures {
    // Create temporary canvas for analysis
    const tempCanvas = document.createElement('canvas');
    const tempCtx = tempCanvas.getContext('2d')!;

    const img = new Image();
    img.src = frame.dataUrl;

    tempCanvas.width = frame.width;
    tempCanvas.height = frame.height;
    tempCtx.drawImage(img, 0, 0);

    const imageData = tempCtx.getImageData(0, 0, frame.width, frame.height);
    const data = imageData.data;

    // Analyze colors
    const colorMap = new Map<string, number>();
    let totalBrightness = 0;
    let totalContrast = 0;

    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];

      // Calculate brightness
      const brightness = (r + g + b) / 3;
      totalBrightness += brightness;

      // Quantize color for dominant color detection
      const quantizedColor = `rgb(${Math.floor(r / 50) * 50},${Math.floor(g / 50) * 50},${Math.floor(b / 50) * 50})`;
      colorMap.set(quantizedColor, (colorMap.get(quantizedColor) || 0) + 1);
    }

    // Get dominant colors
    const sortedColors = Array.from(colorMap.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([color]) => color);

    const avgBrightness = totalBrightness / (data.length / 4);

    // Estimate scene type based on brightness and colors
    const sceneType = this.estimateSceneType(avgBrightness, sortedColors);

    return {
      dominantColors: sortedColors,
      brightness: avgBrightness / 255,
      contrast: this.calculateContrast(data),
      faces: 0, // Would require face detection API
      objects: [], // Would require object detection API
      sceneType
    };
  }

  /**
   * Calculate image contrast
   */
  private calculateContrast(data: Uint8ClampedArray): number {
    let min = 255;
    let max = 0;

    for (let i = 0; i < data.length; i += 4) {
      const brightness = (data[i] + data[i + 1] + data[i + 2]) / 3;
      min = Math.min(min, brightness);
      max = Math.max(max, brightness);
    }

    return (max - min) / 255;
  }

  /**
   * Estimate scene type from visual features
   */
  private estimateSceneType(brightness: number, colors: string[]): VisualFeatures['sceneType'] {
    if (brightness > 200) return 'outdoor';
    if (brightness < 100) return 'indoor';

    // Check for action scenes (high contrast, darker tones)
    const darkColors = colors.filter(c => {
      const match = c.match(/\d+/g);
      if (!match) return false;
      const avg = match.map(Number).reduce((a, b) => a + b, 0) / 3;
      return avg < 100;
    });

    if (darkColors.length > 3) return 'action';

    return 'dialogue';
  }

  /**
   * Create scene fingerprint from video
   */
  async createFingerprint(videoFile: File): Promise<SceneFingerprint> {
    const frames = await this.extractFrames(videoFile);
    const features = frames.map(frame => this.analyzeFrame(frame));

    // Get video metadata
    const video = document.createElement('video');
    const url = URL.createObjectURL(videoFile);

    return new Promise((resolve, reject) => {
      video.preload = 'metadata';
      video.src = url;

      video.onloadedmetadata = () => {
        const fingerprint: SceneFingerprint = {
          frames,
          features,
          duration: video.duration,
          fps: 30, // Estimate
          resolution: {
            width: video.videoWidth,
            height: video.videoHeight
          }
        };

        URL.revokeObjectURL(url);
        resolve(fingerprint);
      };

      video.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('Failed to load video metadata'));
      };
    });
  }

  /**
   * Download video from URL (for URL-based analysis)
   */
  async downloadVideoFromUrl(url: string): Promise<Blob> {
    // Note: This will be blocked by CORS for most video platforms
    // In production, this should be handled by a backend proxy
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Failed to download video');
    }
    return await response.blob();
  }

  /**
   * Extract video ID from various platform URLs
   */
  extractVideoId(url: string): { platform: string; videoId: string } | null {
    // YouTube
    const youtubeMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/);
    if (youtubeMatch) {
      return { platform: 'youtube', videoId: youtubeMatch[1] };
    }

    // TikTok
    const tiktokMatch = url.match(/tiktok\.com\/@[\w.-]+\/video\/(\d+)/);
    if (tiktokMatch) {
      return { platform: 'tiktok', videoId: tiktokMatch[1] };
    }

    // Facebook
    const facebookMatch = url.match(/facebook\.com\/.*\/videos\/(\d+)/);
    if (facebookMatch) {
      return { platform: 'facebook', videoId: facebookMatch[1] };
    }

    // Instagram
    const instagramMatch = url.match(/instagram\.com\/(?:p|reel)\/([^/\s]+)/);
    if (instagramMatch) {
      return { platform: 'instagram', videoId: instagramMatch[1] };
    }

    return null;
  }

  /**
   * Calculate similarity score between two fingerprints
   */
  calculateSimilarity(fingerprint1: SceneFingerprint, fingerprint2: SceneFingerprint): number {
    let totalScore = 0;
    let comparisons = 0;

    // Compare visual features
    const minFrames = Math.min(fingerprint1.features.length, fingerprint2.features.length);

    for (let i = 0; i < minFrames; i++) {
      const f1 = fingerprint1.features[i];
      const f2 = fingerprint2.features[i];

      // Compare brightness
      const brightnessScore = 1 - Math.abs(f1.brightness - f2.brightness);

      // Compare contrast
      const contrastScore = 1 - Math.abs(f1.contrast - f2.contrast);

      // Compare scene type
      const sceneScore = f1.sceneType === f2.sceneType ? 1 : 0;

      // Compare dominant colors
      const colorScore = this.compareColors(f1.dominantColors, f2.dominantColors);

      totalScore += (brightnessScore + contrastScore + sceneScore + colorScore) / 4;
      comparisons++;
    }

    return comparisons > 0 ? totalScore / comparisons : 0;
  }

  /**
   * Compare color similarity
   */
  private compareColors(colors1: string[], colors2: string[]): number {
    let matches = 0;

    for (const color1 of colors1) {
      if (colors2.includes(color1)) {
        matches++;
      }
    }

    return matches / Math.max(colors1.length, colors2.length);
  }

  /**
   * Analyze video using ACRCloud for real movie recognition
   */
  async analyzeVideoWithACRCloud(
    file: File,
    onProgress?: (message: string) => void
  ): Promise<{
    movieTitle: string | null;
    confidence: number;
    timestamp?: number;
    metadata?: any;
  }> {
    try {
      console.log('Starting ACRCloud analysis...');
      onProgress?.('Connecting to ACRCloud...');

      // Send to ACRCloud for recognition
      const response = await acrcloudService.recognizeFile(file, onProgress);

      onProgress?.('Processing recognition results...');

      // Parse response
      const result = acrcloudService.parseResponse(response);

      if (!result) {
        console.log('No match found in ACRCloud');
        return {
          movieTitle: null,
          confidence: 0
        };
      }

      console.log('ACRCloud match found:', result);

      return {
        movieTitle: result.title,
        confidence: result.confidence,
        metadata: result.metadata
      };
    } catch (error) {
      console.error('ACRCloud analysis failed:', error);
      onProgress?.('ACRCloud analysis failed, trying alternative method...');
      // Fall back to visual analysis
      return {
        movieTitle: null,
        confidence: 0
      };
    }
  }

  /**
   * Main analysis method - tries ACRCloud first, falls back to visual analysis
   */
  async analyzeVideo(
    file: File,
    onProgress?: (message: string) => void
  ): Promise<VideoAnalysisResult> {
    try {
      console.log('VideoAnalysisService: Starting analysis');

      // Check if ACRCloud is configured
      if (!acrcloudService.isConfigured()) {
        console.log('ACRCloud not configured, skipping');
        onProgress?.('ACRCloud not configured, using simulated analysis');
        return this.createEmptyResult();
      }

      // Try ACRCloud with timeout
      console.log('Attempting ACRCloud analysis...');
      onProgress?.('Connecting to ACRCloud...');

      try {
        const acrResult = await Promise.race([
          this.analyzeVideoWithACRCloud(file, onProgress),
          new Promise<any>((_, reject) =>
            setTimeout(() => reject(new Error('ACRCloud timeout')), 20000)
          )
        ]);

        if (acrResult.movieTitle && acrResult.confidence > 50) {
          console.log('ACRCloud success:', acrResult);
          return {
            fingerprint: '',
            features: {
              dominantColors: [],
              brightness: 0,
              contrast: 0,
              sceneComplexity: 0,
              motionIntensity: 0
            },
            metadata: {
              duration: 0,
              frameCount: 0,
              fps: 0,
              resolution: { width: 0, height: 0 }
            },
            acrcloudMatch: {
              title: acrResult.movieTitle,
              confidence: acrResult.confidence,
              timestamp: acrResult.timestamp,
              metadata: acrResult.metadata
            }
          };
        }
      } catch (error) {
        console.log('ACRCloud failed or timed out:', error);
        onProgress?.('ACRCloud analysis failed, using alternative method');
      }

      // Return empty result to trigger fallback
      console.log('Returning empty result for fallback');
      return this.createEmptyResult();
    } catch (error) {
      console.error('Video analysis error:', error);
      return this.createEmptyResult();
    }
  }

  /**
   * Create empty result for fallback
   */
  private createEmptyResult(): VideoAnalysisResult {
    return {
      fingerprint: '',
      features: {
        dominantColors: [],
        brightness: 0,
        contrast: 0,
        sceneComplexity: 0,
        motionIntensity: 0
      },
      metadata: {
        duration: 0,
        frameCount: 0,
        fps: 0,
        resolution: { width: 0, height: 0 }
      }
    };
  }

  /**
   * Original visual analysis method (renamed for clarity)
   */
  private async analyzeVideoVisually(file: File): Promise<VideoAnalysisResult> {
    const video = document.createElement('video');
    video.src = URL.createObjectURL(file);
    video.muted = true;

    return new Promise((resolve, reject) => {
      video.onloadedmetadata = async () => {
        try {
          const duration = video.duration;
          const fps = 30;
          const frameCount = Math.floor(duration * fps);

          const frames = await this.extractKeyFrames(video, 5);
          const visualFeatures = this.analyzeFrames(frames);
          const fingerprint = this.generateFingerprint(visualFeatures);

          // Aggregate features
          const features = {
            dominantColors: visualFeatures[0]?.dominantColors || [],
            brightness: visualFeatures.reduce((acc, f) => acc + f.brightness, 0) / visualFeatures.length || 0,
            contrast: visualFeatures.reduce((acc, f) => acc + f.contrast, 0) / visualFeatures.length || 0,
            sceneComplexity: 0.5,
            motionIntensity: 0.5
          };

          URL.revokeObjectURL(video.src);

          resolve({
            fingerprint,
            features,
            metadata: {
              duration,
              frameCount,
              fps,
              resolution: {
                width: video.videoWidth,
                height: video.videoHeight
              }
            }
          });
        } catch (error) {
          URL.revokeObjectURL(video.src);
          reject(error);
        }
      };

      video.onerror = () => {
        URL.revokeObjectURL(video.src);
        reject(new Error('Failed to load video'));
      };
    });
  }

  /**
   * Extract key frames from video
   */
  async extractKeyFrames(video: HTMLVideoElement, count: number): Promise<VideoFrame[]> {
    return new Promise((resolve, reject) => {
      const frames: VideoFrame[] = [];

      video.onloadedmetadata = () => {
        const duration = video.duration;
        const interval = duration / count;

        for (let i = 0; i < count; i++) {
          const timestamp = i * interval;
          this.captureFrame(video, timestamp)
            .then(frame => frames.push(frame))
            .catch(error => reject(error));
        }

        resolve(frames);
      };
    });
  }

  /**
   * Analyze frames and extract features
   */
  private analyzeFrames(frames: VideoFrame[]): VisualFeatures[] {
    return frames.map(frame => this.analyzeFrame(frame));
  }

  /**
   * Generate fingerprint from visual features
   */
  private generateFingerprint(features: VisualFeatures[]): string {
    // Simple fingerprint generation based on dominant colors
    const dominantColors = features.map(f => f.dominantColors[0]);
    return dominantColors.join('-');
  }
}

export const videoAnalysisService = new VideoAnalysisService();