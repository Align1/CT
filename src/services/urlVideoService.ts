/**
 * URL Video Service
 * Handles downloading and processing videos from various platforms
 */

export interface VideoUrlInfo {
  platform: string;
  videoId: string;
  url: string;
}

class UrlVideoService {
  /**
   * Extract video information from URL
   */
  extractVideoInfo(url: string): VideoUrlInfo | null {
    // YouTube
    const youtubeMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/);
    if (youtubeMatch) {
      return { platform: 'youtube', videoId: youtubeMatch[1], url };
    }
    
    // TikTok
    const tiktokMatch = url.match(/tiktok\.com\/@[\w.-]+\/video\/(\d+)/);
    if (tiktokMatch) {
      return { platform: 'tiktok', videoId: tiktokMatch[1], url };
    }
    
    // Facebook
    const facebookMatch = url.match(/facebook\.com\/.*\/videos\/(\d+)/);
    if (facebookMatch) {
      return { platform: 'facebook', videoId: facebookMatch[1], url };
    }
    
    // Instagram
    const instagramMatch = url.match(/instagram\.com\/(?:p|reel)\/([\w-]+)/);
    if (instagramMatch) {
      return { platform: 'instagram', videoId: instagramMatch[1], url };
    }
    
    // Twitter/X
    const twitterMatch = url.match(/(?:twitter\.com|x\.com)\/\w+\/status\/(\d+)/);
    if (twitterMatch) {
      return { platform: 'twitter', videoId: twitterMatch[1], url };
    }
    
    // Vimeo
    const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
    if (vimeoMatch) {
      return { platform: 'vimeo', videoId: vimeoMatch[1], url };
    }
    
    return null;
  }

  /**
   * Download video from URL using a proxy approach
   * Note: In production, this should be handled by a backend service
   */
  async downloadVideo(url: string): Promise<File> {
    const videoInfo = this.extractVideoInfo(url);
    
    if (!videoInfo) {
      throw new Error('Unsupported video URL');
    }

    // For now, we'll use a simulated approach
    // In production, you would:
    // 1. Send URL to your backend
    // 2. Backend uses yt-dlp or similar tool to download
    // 3. Backend returns video file or processes it directly
    
    throw new Error(
      `Video download from ${videoInfo.platform} requires backend processing. ` +
      `Please upload the video file directly for now.`
    );
  }

  /**
   * Get embed URL for preview (if available)
   */
  getEmbedUrl(url: string): string | null {
    const videoInfo = this.extractVideoInfo(url);
    
    if (!videoInfo) return null;

    switch (videoInfo.platform) {
      case 'youtube':
        return `https://www.youtube.com/embed/${videoInfo.videoId}`;
      case 'vimeo':
        return `https://player.vimeo.com/video/${videoInfo.videoId}`;
      default:
        return null;
    }
  }

  /**
   * Check if platform supports direct embedding
   */
  supportsEmbed(url: string): boolean {
    const videoInfo = this.extractVideoInfo(url);
    return videoInfo?.platform === 'youtube' || videoInfo?.platform === 'vimeo';
  }
}

export const urlVideoService = new UrlVideoService();
