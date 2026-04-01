import { supabase } from '@/lib/supabase';
import type { MovieMatch } from './tmdbApi';

export interface WatchlistItem {
    id: string;
    tmdb_id: number;
    movie_title: string;
    movie_year: number;
    movie_poster: string;
    movie_backdrop?: string;
    rating: number;
    created_at: string;
}

export const watchlistService = {
    async addToWatchlist(userId: string, movie: MovieMatch): Promise<{ error: any }> {
        try {
            const { error } = await supabase
                .from('watchlists')
                .insert({
                    user_id: userId,
                    tmdb_id: movie.id,
                    movie_title: movie.title,
                    movie_year: parseInt(movie.year) || null,
                    movie_poster: movie.poster,
                    movie_backdrop: movie.backdrop,
                    rating: movie.rating
                });

            if (error) {
                console.error('Supabase error adding to watchlist:', error.message, error.details, error.hint);
                return { error };
            }

            return { error: null };
        } catch (error: any) {
            console.error('Error adding to watchlist:', error?.message || error);
            return { error };
        }
    },

    async removeFromWatchlist(userId: string, tmdbId: number): Promise<{ error: any }> {
        try {
            const { error } = await supabase
                .from('watchlists')
                .delete()
                .match({ user_id: userId, tmdb_id: tmdbId });

            if (error) {
                console.error('Supabase error removing from watchlist:', error.message, error.details, error.hint);
                return { error };
            }

            return { error: null };
        } catch (error: any) {
            console.error('Error removing from watchlist:', error?.message || error);
            return { error };
        }
    },

    async getWatchlist(userId: string): Promise<WatchlistItem[]> {
        try {
            const { data, error } = await supabase
                .from('watchlists')
                .select('*')
                .eq('user_id', userId)
                .order('created_at', { ascending: false });

            if (error) {
                console.error('Supabase error fetching watchlist:', error.message, error.details, error.hint);
                throw error;
            }
            return (data || []) as WatchlistItem[];
        } catch (error: any) {
            console.error('Error fetching watchlist:', error?.message || error);
            return [];
        }
    },

    async isInWatchlist(userId: string, tmdbId: number): Promise<boolean> {
        try {
            const { data, error } = await supabase
                .from('watchlists')
                .select('id')
                .match({ user_id: userId, tmdb_id: tmdbId })
                .single();

            if (error) return false;
            return !!data;
        } catch {
            return false;
        }
    }
};
