import CryptoJS from 'crypto-js';

interface ACRCloudConfig {
  host: string;
  accessKey: string;
  accessSecret: string;
  timeout: number;
}

interface ACRCloudResponse {
  status: {
    msg: string;
    code: number;
  };
  metadata?: {
    custom_files?: Array<{
      title: string;
      duration_ms: number;
      score: number;
    }>;
    music?: Array<{
      external_metadata?: {
        youtube?: {
          vid: string;
        };
      };
      title: string;
      artists?: Array<{ name: string }>;
      album?: { name: string };
      score: number;
    }>;
  };
}

class ACRCloudService {
  private config: ACRCloudConfig;

  constructor() {
    this.config = {
      host: import.meta.env.VITE_ACRCLOUD_HOST || 'identify-us-west-2.acrcloud.com',
      accessKey: import.meta.env.VITE_ACRCLOUD_ACCESS_KEY || '',
      accessSecret: import.meta.env.VITE_ACRCLOUD_ACCESS_SECRET || '',
      timeout: 10000
    };

    // Log configuration status (without exposing secrets)
    console.log('ACRCloud Configuration:', {
      host: this.config.host,
      hasAccessKey: !!this.config.accessKey,
      hasAccessSecret: !!this.config.accessSecret,
      accessKeyLength: this.config.accessKey.length,
      accessSecretLength: this.config.accessSecret.length
    });
  }

  /**
   * Check if ACRCloud is properly configured
   */
  isConfigured(): boolean {
    return !!(this.config.host && this.config.accessKey && this.config.accessSecret);
  }

  /**
   * Generate signature for ACRCloud API authentication
   */
  private generateSignature(
    method: string,
    uri: string,
    accessKey: string,
    dataType: string,
    signatureVersion: string,
    timestamp: number
  ): string {
    const stringToSign = [method, uri, accessKey, dataType, signatureVersion, timestamp].join('\n');
    return CryptoJS.HmacSHA1(stringToSign, this.config.accessSecret).toString(CryptoJS.enc.Base64);
  }

  /**
   * Extract audio from video file with timeout
   */
  private async extractAudioFromVideo(file: File): Promise<Uint8Array | null> {
    return new Promise((resolve) => {
      const timeout = setTimeout(() => {
        console.log('Audio extraction timeout, using raw file');
        resolve(null);
      }, 12000); // 12 second timeout

      try {
        const video = document.createElement('video');
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        
        video.src = URL.createObjectURL(file);
        video.muted = true;
        video.crossOrigin = 'anonymous';
        
        video.onloadedmetadata = async () => {
          try {
            console.log('Video metadata loaded, duration:', video.duration);
            
            // For short clips, use the full duration
            const recordDuration = Math.min(video.duration * 1000, 10000);
            
            // Create audio source from video
            const source = audioContext.createMediaElementSource(video);
            const destination = audioContext.createMediaStreamDestination();
            source.connect(destination);
            
            // Record audio
            const mediaRecorder = new MediaRecorder(destination.stream);
            const chunks: Blob[] = [];
            
            mediaRecorder.ondataavailable = (e) => {
              if (e.data.size > 0) {
                chunks.push(e.data);
              }
            };
            
            mediaRecorder.onstop = async () => {
              clearTimeout(timeout);
              console.log('Audio recording stopped, total chunks:', chunks.length);
              
              if (chunks.length === 0) {
                console.warn('No audio chunks recorded');
                resolve(null);
                return;
              }
              
              const audioBlob = new Blob(chunks, { type: 'audio/webm' });
              const arrayBuffer = await audioBlob.arrayBuffer();
              URL.revokeObjectURL(video.src);
              resolve(new Uint8Array(arrayBuffer));
            };
            
            mediaRecorder.start(1000); // Collect data every second
            await video.play();
            
            // Record for calculated duration
            setTimeout(() => {
              console.log('Stopping audio recording after', recordDuration, 'ms');
              if (mediaRecorder.state !== 'inactive') {
                mediaRecorder.stop();
              }
              video.pause();
            }, recordDuration);
          } catch (error) {
            clearTimeout(timeout);
            console.error('Audio extraction error:', error);
            URL.revokeObjectURL(video.src);
            resolve(null);
          }
        };
        
        video.onerror = (e) => {
          clearTimeout(timeout);
          console.error('Video loading error:', e);
          URL.revokeObjectURL(video.src);
          resolve(null);
        };
      } catch (error) {
        clearTimeout(timeout);
        console.error('Failed to create video element:', error);
        resolve(null);
      }
    });
  }

  /**
   * Recognize video/audio from file with progress callback
   */
  async recognizeFile(file: File, onProgress?: (message: string) => void): Promise<ACRCloudResponse> {
    if (!this.isConfigured()) {
      throw new Error('ACRCloud is not configured. Please set VITE_ACRCLOUD_HOST, VITE_ACRCLOUD_ACCESS_KEY, and VITE_ACRCLOUD_ACCESS_SECRET environment variables.');
    }

    try {
      console.log('Starting ACRCloud recognition for file:', file.name, 'Size:', file.size, 'Type:', file.type);
      onProgress?.('Preparing video file...');
      
      // Read file as array buffer
      const arrayBuffer = await file.arrayBuffer();
      const uint8Array = new Uint8Array(arrayBuffer);

      console.log('File loaded, extracting audio...');
      onProgress?.('Extracting audio from video...');

      // For video files, extract audio
      const audioData = await this.extractAudioFromVideo(file);

      if (!audioData) {
        console.warn('Failed to extract audio, using raw file data');
        onProgress?.('Using raw video data for analysis...');
      } else {
        console.log('Audio extracted successfully, size:', audioData.length);
        onProgress?.('Analyzing audio fingerprint...');
      }

      onProgress?.('Sending to ACRCloud...');
      return await this.recognize(audioData || uint8Array);
    } catch (error) {
      console.error('ACRCloud recognition error:', error);
      throw new Error(`Failed to recognize video: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Send recognition request to ACRCloud
   */
  private async recognize(audioData: Uint8Array): Promise<ACRCloudResponse> {
    const timestamp = Math.floor(Date.now() / 1000);
    const dataType = 'audio';
    const signatureVersion = '1';
    const method = 'POST';
    const uri = '/v1/identify';

    console.log('Generating signature with timestamp:', timestamp);

    const signature = this.generateSignature(
      method,
      uri,
      this.config.accessKey,
      dataType,
      signatureVersion,
      timestamp
    );

    console.log('Signature generated, preparing request...');

    // Create form data
    const formData = new FormData();
    formData.append('sample', new Blob([audioData]), 'sample.webm');
    formData.append('access_key', this.config.accessKey);
    formData.append('data_type', dataType);
    formData.append('signature_version', signatureVersion);
    formData.append('signature', signature);
    formData.append('sample_bytes', audioData.length.toString());
    formData.append('timestamp', timestamp.toString());

    const url = `https://${this.config.host}${uri}`;
    console.log('Sending request to:', url);

    const response = await fetch(url, {
      method: 'POST',
      body: formData
    });

    console.log('Response status:', response.status, response.statusText);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('ACRCloud API error response:', errorText);
      throw new Error(`ACRCloud API error: ${response.statusText} - ${errorText}`);
    }

    const result = await response.json();
    console.log('ACRCloud response:', result);

    return result;
  }

  /**
   * Parse ACRCloud response and extract movie information
   */
  parseResponse(response: ACRCloudResponse): {
    title: string;
    confidence: number;
    metadata?: any;
  } | null {
    if (response.status.code !== 0) {
      return null;
    }

    // Check for custom files (movies/TV shows)
    if (response.metadata?.custom_files && response.metadata.custom_files.length > 0) {
      const match = response.metadata.custom_files[0];
      return {
        title: match.title,
        confidence: match.score,
        metadata: match
      };
    }

    // Check for music (might have movie soundtrack info)
    if (response.metadata?.music && response.metadata.music.length > 0) {
      const match = response.metadata.music[0];
      return {
        title: match.title,
        confidence: match.score,
        metadata: match
      };
    }

    return null;
  }
}

export const acrcloudService = new ACRCloudService();