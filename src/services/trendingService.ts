import { supabase } from '@/lib/supabase';

export interface TrendingIdentity {
    id: string;
    movie_title: string;
    movie_year: number;
    movie_poster: string;
    confidence: number;
    created_at: string;
}

export const trendingService = {
    async getTrendingIdentities(limit = 10): Promise<TrendingIdentity[]> {
        try {
            const { data, error } = await supabase
                .from('search_history')
                .select('id, movie_title, movie_year, movie_poster, confidence, created_at')
                .not('movie_title', 'is', null)
                .not('movie_poster', 'is', null) // Only show items with posters
                .eq('is_public', true)
                .order('created_at', { ascending: false })
                .limit(limit);

            if (error) {
                console.error('Supabase error fetching trending:', error.message, error.details, error.hint);
                throw error;
            }
            return data || [];
        } catch (error: any) {
            console.error('Error fetching trending identities:', error?.message || error);
            // Return mock data for demo if database is empty or errors
            return this.getMockTrendingIdentities();
        }
    },

    getMockTrendingIdentities(): TrendingIdentity[] {
        return [
            {
                id: '1',
                movie_title: 'Inception',
                movie_year: 2010,
                movie_poster: 'https://image.tmdb.org/t/p/w500/o0jNaSTU00jSTUn9vS3o9p1vJJn.jpg',
                confidence: 0.98,
                created_at: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
            },
            {
                id: '2',
                movie_title: 'The Dark Knight',
                movie_year: 2008,
                movie_poster: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDr9p1vJJnSETX7Xobd.jpg',
                confidence: 0.95,
                created_at: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
            },
            {
                id: '3',
                movie_title: 'Interstellar',
                movie_year: 2014,
                movie_poster: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
                confidence: 0.92,
                created_at: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
            },
            {
                id: '4',
                movie_title: 'Pulp Fiction',
                movie_year: 1994,
                movie_poster: 'https://image.tmdb.org/t/p/w500/d5iIl9h9btztU0ccUhwCDFNaENT.jpg',
                confidence: 0.88,
                created_at: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
            },
            {
                id: '5',
                movie_title: 'The Matrix',
                movie_year: 1999,
                movie_poster: 'https://image.tmdb.org/t/p/w500/f89U3Y9L7qS0GwkSRTzSvi97K9P.jpg',
                confidence: 0.99,
                created_at: new Date(Date.now() - 1000 * 60 * 300).toISOString(),
            },
        ];
    }
};
