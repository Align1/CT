-- Watchlist table
CREATE TABLE IF NOT EXISTS public.watchlists (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  tmdb_id INTEGER NOT NULL,
  movie_title TEXT NOT NULL,
  movie_year INTEGER,
  movie_poster TEXT,
  movie_backdrop TEXT,
  rating DECIMAL(3,1),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, tmdb_id)
);

-- Index for performance
CREATE INDEX IF NOT EXISTS idx_watchlists_user_id ON public.watchlists(user_id);

-- Enable realtime
ALTER PUBLICATION supabase_realtime ADD TABLE watchlists;
