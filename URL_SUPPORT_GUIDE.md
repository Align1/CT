# URL Video Support Guide

## 🎬 Current Implementation

ClipTrace now has **frontend URL detection** for major video platforms:

### ✅ Supported Platforms
- YouTube
- TikTok  
- Facebook
- Instagram
- Twitter/X
- Vimeo

### 🔍 What Works Now
1. **URL Detection** - Automatically identifies video platform
2. **URL Validation** - Checks if URL is valid and supported
3. **Platform Badges** - Shows supported platforms in UI
4. **Video ID Extraction** - Parses video IDs from URLs

### ⚠️ Current Limitation

**Direct video download from URLs requires backend processing** due to:
- CORS restrictions in browsers
- Platform API requirements
- Terms of service compliance

### 🛠️ How to Use (Current Workaround)

**Option 1: Manual Download**
1. Download the video from the platform to your device
2. Use the "Upload File" tab in ClipTrace
3. Upload the downloaded video file

**Option 2: Browser Extensions**
- Use browser extensions to download videos
- Then upload to ClipTrace

### 🚀 Future Backend Implementation

To enable direct URL processing, you'll need to add a backend service:

#### Recommended Approach:

**1. Create a Supabase Edge Function:**

```typescript
// supabase/functions/download-video/index.ts
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

serve(async (req) => {
  const { url } = await req.json()
  
  // Use yt-dlp or similar tool
  const process = Deno.run({
    cmd: ["yt-dlp", "-f", "best", "-o", "-", url],
    stdout: "piped",
  })
  
  const output = await process.output()
  
  return new Response(output, {
    headers: { "Content-Type": "video/mp4" }
  })
})
```

**2. Install yt-dlp in your backend:**
```bash
pip install yt-dlp
```

**3. Update frontend to call backend:**
```typescript
const response = await supabase.functions.invoke('download-video', {
  body: { url: videoUrl }
})
const blob = await response.blob()
const file = new File([blob], 'video.mp4', { type: 'video/mp4' })
```

### 📋 Alternative Solutions

**Option A: Third-party APIs**
- Use services like RapidAPI video downloaders
- Requires API keys and may have costs

**Option B: Server-side Processing**
- Set up a Node.js/Python backend
- Use libraries like `youtube-dl`, `yt-dlp`, or platform-specific APIs
- Handle video download and forward to ClipTrace

**Option C: Browser Extension**
- Create a Chrome/Firefox extension
- Extension can bypass CORS restrictions
- Download video and send to ClipTrace

### 🎯 Recommended Next Steps

1. **For MVP/Testing:**
   - Keep current manual download workflow
   - Focus on core video analysis features

2. **For Production:**
   - Implement Supabase Edge Function with yt-dlp
   - Add rate limiting and caching
   - Handle platform-specific authentication if needed

3. **Legal Considerations:**
   - Ensure compliance with platform Terms of Service
   - Add user disclaimers about video usage rights
   - Consider implementing usage limits

### 💡 User Experience Tips

**Current UI includes:**
- Clear error messages explaining the limitation
- Step-by-step instructions for manual download
- Platform detection to show users what's supported
- "Coming soon" messaging for backend support

**When backend is ready:**
- Remove error message
- Add loading states for download progress
- Show download speed/progress
- Cache downloaded videos temporarily

---

**Note:** The frontend is fully prepared for URL support. Once you add the backend video download service, simply remove the error throw in `ClipTraceApp.tsx` and the feature will work seamlessly!
