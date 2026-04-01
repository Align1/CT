import { useState, useCallback } from 'react';
import { Upload, Link, Film, Youtube, Facebook, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch'; // Added Switch import

interface ClipUploadProps {
  onAnalyze: (file: File | string, isPublic?: boolean) => void;
  isAnalyzing?: boolean;
}

export default function ClipUpload({ onAnalyze, isAnalyzing = false }: ClipUploadProps) {
  const [dragActive, setDragActive] = useState(false);
  const [url, setUrl] = useState('');
  const [urlError, setUrlError] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [isPublic, setIsPublic] = useState(true);

  const supportedPlatforms = [
    { name: 'YouTube', icon: Youtube, pattern: /youtube\.com|youtu\.be/i },
    { name: 'TikTok', icon: Film, pattern: /tiktok\.com/i },
    { name: 'Facebook', icon: Facebook, pattern: /facebook\.com|fb\.watch/i },
    { name: 'Instagram', icon: Film, pattern: /instagram\.com/i },
    { name: 'Twitter/X', icon: Film, pattern: /twitter\.com|x\.com/i },
    { name: 'Vimeo', icon: Film, pattern: /vimeo\.com/i },
  ];

  const validateUrl = (urlString: string): boolean => {
    try {
      new URL(urlString);
      return true;
    } catch {
      return false;
    }
  };

  const detectPlatform = (urlString: string): string | null => {
    for (const platform of supportedPlatforms) {
      if (platform.pattern.test(urlString)) {
        return platform.name;
      }
    }
    return null;
  };

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('video/')) {
        setSelectedFile(file);
        setUploadSuccess(true);
        setTimeout(() => {
          onAnalyze(file, isPublic);
          setUploadSuccess(false);
        }, 800);
      }
    }
  }, [onAnalyze]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.type.startsWith('video/')) {
        setSelectedFile(file);
        setUploadSuccess(true);
        setTimeout(() => {
          onAnalyze(file, isPublic);
          setUploadSuccess(false);
        }, 800);
      }
    }
  };

  const handleUrlSubmit = () => {
    setUrlError('');

    if (!url.trim()) {
      setUrlError('Please enter a URL');
      return;
    }

    if (!validateUrl(url.trim())) {
      setUrlError('Please enter a valid URL');
      return;
    }

    const platform = detectPlatform(url.trim());
    if (!platform) {
      setUrlError('URL not recognized. Supported: YouTube, TikTok, Facebook, Instagram, Twitter/X, Vimeo');
      return;
    }

    onAnalyze(url.trim(), isPublic);
    setUrl('');
  };

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUrl(e.target.value);
    setUrlError('');
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleUrlSubmit();
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 sm:px-6 bg-black">
      <motion.div
        className="text-center mb-6 sm:mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center justify-center mb-3 sm:mb-4">
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          >
            <Film className="h-10 w-10 sm:h-12 sm:w-12 text-red-500 mr-2 sm:mr-3" />
          </motion.div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">ClipTrace</h1>
        </div>
        <motion.p
          className="text-gray-400 text-base sm:text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Identify any movie scene from a short video clip
        </motion.p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
      >
        <Card className="bg-gray-900 border-gray-700 shadow-2xl">
          <CardContent className="p-4 sm:p-6">
            <Tabs defaultValue="url" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-gray-800">
                <TabsTrigger value="url" className="text-white data-[state=active]:bg-red-600 text-xs sm:text-sm transition-all">
                  <Link className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                  Paste URL
                </TabsTrigger>
                <TabsTrigger value="upload" className="text-white data-[state=active]:bg-red-600 text-xs sm:text-sm transition-all">
                  <Upload className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                  Upload File
                </TabsTrigger>
              </TabsList>

              <TabsContent value="url" className="mt-4 sm:mt-6">
                <motion.div
                  className="space-y-4"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div>
                    <Label htmlFor="video-url" className="text-white text-sm sm:text-base flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-red-500" />
                      Video URL
                    </Label>
                    <Input
                      id="video-url"
                      type="url"
                      placeholder="Paste link from YouTube, TikTok, Facebook, Instagram..."
                      value={url}
                      onChange={handleUrlChange}
                      onKeyPress={handleKeyPress}
                      className={`mt-2 bg-gray-800 border-gray-600 text-white placeholder-gray-400 text-sm sm:text-base transition-all ${urlError ? 'border-red-500 shake' : ''
                        }`}
                      disabled={isAnalyzing}
                    />
                    <AnimatePresence>
                      {urlError && (
                        <motion.p
                          className="text-red-400 text-xs sm:text-sm mt-2"
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                        >
                          {urlError}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Supported Platforms */}
                  <motion.div
                    className="bg-gray-800 rounded-lg p-3 sm:p-4"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                  >
                    <p className="text-gray-300 text-xs sm:text-sm mb-2 sm:mb-3">Supported platforms:</p>
                    <div className="flex flex-wrap gap-2">
                      {supportedPlatforms.map((platform, index) => (
                        <motion.div
                          key={platform.name}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.05 }}
                        >
                          <Badge
                            variant="outline"
                            className="text-gray-300 border-gray-600 text-xs hover:border-red-500 hover:text-red-400 transition-colors cursor-default"
                          >
                            <platform.icon className="h-3 w-3 mr-1" />
                            {platform.name}
                          </Badge>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>

                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <div className="flex items-center space-x-2 mb-4">
                      <input
                        type="checkbox"
                        id="is-public-url"
                        checked={isPublic}
                        onChange={(e) => setIsPublic(e.target.checked)}
                        className="w-4 h-4 rounded border-gray-600 bg-gray-800 text-red-600 focus:ring-red-500"
                      />
                      <Label htmlFor="is-public-url" className="text-gray-400 text-xs cursor-pointer">
                        Share identification in trending feed
                      </Label>
                    </div>
                    <Button
                      onClick={handleUrlSubmit}
                      disabled={!url.trim() || isAnalyzing}
                      className="w-full bg-red-600 hover:bg-red-700 text-white text-sm sm:text-base transition-all shadow-lg hover:shadow-red-600/50"
                    >
                      {isAnalyzing ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="mr-2"
                          >
                            <Film className="h-4 w-4" />
                          </motion.div>
                          Analyzing...
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-4 w-4 mr-2" />
                          Analyze Video
                        </>
                      )}
                    </Button>
                  </motion.div>

                  {/* Example URLs */}
                  <motion.div
                    className="bg-gray-800/50 rounded-lg p-3 border border-gray-700"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    <p className="text-gray-400 text-xs mb-2">Example URLs:</p>
                    <div className="space-y-1 text-xs text-gray-500">
                      <p>• https://www.youtube.com/watch?v=...</p>
                      <p>• https://www.tiktok.com/@user/video/...</p>
                      <p>• https://www.facebook.com/watch?v=...</p>
                    </div>
                  </motion.div>
                </motion.div>
              </TabsContent>

              <TabsContent value="upload" className="mt-4 sm:mt-6">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.div
                    className={`relative border-2 border-dashed rounded-lg p-6 sm:p-8 text-center transition-all ${dragActive
                      ? 'border-red-500 bg-red-500/10 scale-105'
                      : 'border-gray-600 hover:border-gray-500'
                      }`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                    whileHover={{ scale: 1.02 }}
                    animate={dragActive ? { scale: 1.05 } : { scale: 1 }}
                  >
                    <input
                      type="file"
                      accept="video/*"
                      onChange={handleFileSelect}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      disabled={isAnalyzing}
                    />

                    <AnimatePresence mode="wait">
                      {uploadSuccess ? (
                        <motion.div
                          key="success"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0 }}
                        >
                          <CheckCircle2 className="h-10 w-10 sm:h-12 sm:w-12 text-green-500 mx-auto mb-3 sm:mb-4" />
                          <p className="text-green-400 text-base sm:text-lg mb-2">
                            File uploaded successfully!
                          </p>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="upload"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        >
                          <motion.div
                            animate={dragActive ? { y: -10 } : { y: 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <Upload className="h-10 w-10 sm:h-12 sm:w-12 text-gray-400 mx-auto mb-3 sm:mb-4" />
                          </motion.div>
                          <p className="text-white text-base sm:text-lg mb-2">
                            {dragActive ? 'Drop it here!' : 'Drop your video file here or click to browse'}
                          </p>
                          <p className="text-gray-400 text-xs sm:text-sm">
                            Supports MP4, MOV, AVI, and other video formats
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                  <div className="flex items-center justify-center space-x-2 mt-4">
                    <input
                      type="checkbox"
                      id="is-public-upload"
                      checked={isPublic}
                      onChange={(e) => setIsPublic(e.target.checked)}
                      className="w-4 h-4 rounded border-gray-600 bg-gray-800 text-red-600 focus:ring-red-500"
                    />
                    <Label htmlFor="is-public-upload" className="text-gray-400 text-xs cursor-pointer">
                      Share identification in trending feed
                    </Label>
                  </div>
                </motion.div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}