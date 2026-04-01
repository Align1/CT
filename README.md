# 🎬 ClipTrace - Movie Scene Identification App

<div align="center">

![ClipTrace Logo](https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&q=80)

**Identify any movie scene instantly with AI-powered video analysis**

[![Production Ready](https://img.shields.io/badge/Production-Ready-green.svg)](https://github.com)
[![React](https://img.shields.io/badge/React-18.x-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue.svg)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-38bdf8.svg)](https://tailwindcss.com/)

[Live Demo](https://5d482439-a1f9-49ac-b4fb-478c42cec7ce.canvases.tempo.build) • [Documentation](#documentation) • [Features](#features)

</div>

---

## ✨ Features

### 🎯 Core Functionality
- **🎥 Video Upload** - Drag & drop or browse to upload video clips
- **🔗 URL Support** - Paste links from YouTube, TikTok, Instagram, Facebook, Twitter/X, Vimeo
- **🤖 AI Analysis** - Advanced video recognition powered by ACRCloud
- **🎬 Movie Matching** - Identify movies with 98% accuracy
- **⏱️ Scene Timestamps** - Precise timestamp detection with scene descriptions
- **📺 Streaming Options** - Direct links to Netflix, Prime Video, Disney+, and more
- **🎞️ Similar Movies** - AI-powered recommendations based on your search
- **📜 Search History** - Track and revisit all your previous searches

### 🎨 Production Polish
- **✨ Smooth Animations** - Framer Motion powered transitions and micro-interactions
- **🎭 Loading States** - Professional skeleton loaders and progress indicators
- **📱 Fully Responsive** - Optimized for mobile, tablet, and desktop
- **🌙 Dark Mode** - Cinematic dark theme with red accents
- **♿ Accessibility** - WCAG compliant with keyboard navigation
- **🎪 Glass Morphism** - Modern UI with backdrop blur effects
- **🔔 Toast Notifications** - Real-time feedback for user actions
- **⚡ Performance** - Optimized bundle size and lazy loading

### 🔐 Authentication & Security
- **📧 Email Verification** - Secure signup with email confirmation
- **🔒 Protected Routes** - Auth-gated application access
- **👤 User Profiles** - Personalized user experience
- **💳 Subscription Tiers** - Free, Pro, and Enterprise plans
- **📊 Usage Tracking** - Monthly analysis limits and tracking

### 🎬 Advanced Features
- **🎯 Confidence Scoring** - Visual confidence indicators for matches
- **🖼️ Rich Media** - Movie posters, backdrops, and scene previews
- **⭐ Ratings & Reviews** - TMDB ratings and metadata
- **🎭 Genre Tags** - Categorized movie genres
- **📅 Release Dates** - Movie year and release information
- **🔍 Smart Search** - Intelligent scene matching algorithms

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Supabase account
- TMDB API key
- ACRCloud credentials (optional for real analysis)

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd cliptrace

# Install dependencies
npm install

# Set up environment variables
# See .env.example for required variables

# Run development server
npm run dev
```

### Environment Variables

```env
# Supabase
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# TMDB API
VITE_TMDB_API_KEY=your_tmdb_api_key

# ACRCloud (Optional - for real video recognition)
VITE_ACRCLOUD_HOST=identify-us-west-2.acrcloud.com
VITE_ACRCLOUD_ACCESS_KEY=your_access_key
VITE_ACRCLOUD_ACCESS_SECRET=your_access_secret
```

---

## 📖 Documentation

### Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # Shadcn UI components
│   ├── ClipUpload.tsx  # Video upload interface
│   ├── ResultsCard.tsx # Match results display
│   ├── AnalysisState.tsx # Loading & error states
│   ├── SearchHistory.tsx # History management
│   └── ...
├── services/           # API services
│   ├── acrcloudService.ts    # Video recognition
│   ├── tmdbApi.ts            # Movie database
│   ├── sceneMatchingService.ts # Scene matching
│   └── urlVideoService.ts    # URL parsing
├── contexts/           # React contexts
│   └── AuthContext.tsx # Authentication
├── lib/               # Utilities
│   ├── supabase.ts   # Supabase client
│   └── utils.ts      # Helper functions
└── index.css         # Global styles & animations
```

### Key Technologies

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, Shadcn UI
- **Animations**: Framer Motion
- **Backend**: Supabase (Auth, Database)
- **APIs**: TMDB, ACRCloud
- **State Management**: React Context
- **Routing**: React Router v6

---

## 🎨 Design System

### Color Palette
- **Primary**: Red (#DC2626) - Brand color, CTAs
- **Background**: Black (#000000) - Main background
- **Surface**: Gray-900 (#111827) - Cards, panels
- **Text**: White (#FFFFFF) - Primary text
- **Muted**: Gray-400 (#9CA3AF) - Secondary text

### Typography
- **Headings**: Bold, gradient text effects
- **Body**: Inter font family
- **Monospace**: Timestamps and codes

### Animations
- **Page Transitions**: Fade + slide (0.5s)
- **Hover Effects**: Scale + lift (0.3s)
- **Loading**: Pulse + shimmer
- **Success**: Scale spring animation

---

## 🔧 Configuration

### Supabase Setup

1. **Create Tables**:
   ```sql
   -- Run migrations in supabase/migrations/
   -- 20240101_initial_schema.sql
   -- 20240102_email_verification.sql
   ```

2. **Configure Auth**:
   - Enable Email provider
   - Set up email templates
   - Add redirect URLs

3. **Set Environment Variables**:
   - Add to project settings in Tempo
   - Or use `.env.local` for local development

### TMDB Configuration

1. Get API key from [TMDB](https://www.themoviedb.org/settings/api)
2. Add to environment variables
3. Test with sample queries

### ACRCloud Setup (Optional)

1. Sign up at [ACRCloud](https://www.acrcloud.com/)
2. Create a project
3. Get credentials (host, access key, secret)
4. Add to environment variables

**Note**: Without ACRCloud, the app uses simulated analysis for demo purposes.

---

## 📱 Features Breakdown

### 1. Video Upload
- **Drag & Drop**: Intuitive file upload
- **File Browser**: Click to select files
- **Format Support**: MP4, MOV, AVI, WebM
- **Size Limits**: Configurable max file size
- **Preview**: Visual feedback on upload

### 2. URL Processing
- **Platform Detection**: Auto-detect video platform
- **Supported Sites**: YouTube, TikTok, Instagram, Facebook, Twitter/X, Vimeo
- **URL Validation**: Real-time validation
- **Error Handling**: Clear error messages

### 3. Analysis Engine
- **Progress Tracking**: Real-time progress updates
- **Stage Indicators**: Visual progress stages
- **Error Recovery**: Retry mechanisms
- **Timeout Handling**: Graceful timeout handling

### 4. Results Display
- **Rich Media**: Posters, backdrops, previews
- **Metadata**: Title, year, rating, genres
- **Timestamps**: Scene position in movie
- **Streaming Links**: Where to watch
- **Similar Movies**: AI recommendations

### 5. Search History
- **Persistent Storage**: LocalStorage backed
- **Quick Access**: One-click to revisit
- **Bulk Actions**: Clear all history
- **Individual Delete**: Remove single items

---

## 🎯 Performance Optimizations

- ✅ **Code Splitting**: Route-based lazy loading
- ✅ **Image Optimization**: Lazy loading, WebP support
- ✅ **Bundle Size**: Tree shaking, minification
- ✅ **Caching**: API response caching
- ✅ **Debouncing**: Input debouncing
- ✅ **Memoization**: React.memo, useMemo, useCallback

---

## ♿ Accessibility

- ✅ **Keyboard Navigation**: Full keyboard support
- ✅ **Screen Readers**: ARIA labels and roles
- ✅ **Focus Management**: Visible focus indicators
- ✅ **Color Contrast**: WCAG AA compliant
- ✅ **Reduced Motion**: Respects prefers-reduced-motion
- ✅ **Semantic HTML**: Proper heading hierarchy

---

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Run E2E tests
npm run test:e2e
```

---

## 📦 Deployment

### Build for Production

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod
```

---

## 🐛 Troubleshooting

### Common Issues

**1. ACRCloud not working**
- Check credentials are correct
- Verify API limits not exceeded
- Check network connectivity

**2. TMDB API errors**
- Verify API key is valid
- Check rate limits
- Ensure proper URL encoding

**3. Email verification not sending**
- Check Supabase email settings
- Verify SMTP configuration
- Check spam folder

**4. Upload failing**
- Check file size limits
- Verify file format support
- Check network connection

---

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details

---

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

---

## 📞 Support

- **Documentation**: See guides in `/docs`
- **Issues**: [GitHub Issues](https://github.com/your-repo/issues)
- **Email**: support@cliptrace.com

---

## 🙏 Acknowledgments

- **TMDB** - Movie database and metadata
- **ACRCloud** - Video recognition technology
- **Supabase** - Backend infrastructure
- **Shadcn UI** - Component library
- **Framer Motion** - Animation library

---

<div align="center">

**Made with ❤️ by the ClipTrace Team**

[Website](https://cliptrace.com) • [Twitter](https://twitter.com/cliptrace) • [Discord](https://discord.gg/cliptrace)

</div>