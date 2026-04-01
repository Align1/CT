import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Trash2, Film, Star, Play } from 'lucide-react';
import type { WatchlistItem } from '@/services/watchlistService';

interface WatchlistProps {
    items: WatchlistItem[];
    onRemove: (tmdbId: number) => void;
    onSelect: (item: WatchlistItem) => void;
}

export default function Watchlist({ items, onRemove, onSelect }: WatchlistProps) {
    if (items.length === 0) {
        return (
            <Card className="bg-gray-900 border-gray-800 border-dashed py-12">
                <CardContent className="flex flex-col items-center justify-center text-center">
                    <Film className="h-12 w-12 text-gray-700 mb-4" />
                    <h3 className="text-xl font-semibold text-gray-400 mb-2">Your watchlist is empty</h3>
                    <p className="text-gray-500 max-w-sm">
                        Save movies you discover to watch them later. Your watchlist will appear here.
                    </p>
                </CardContent>
            </Card>
        );
    }

    return (
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            <AnimatePresence mode="popLayout">
                {items.map((item) => (
                    <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.3 }}
                    >
                        <Card className="bg-gray-900 border-gray-800 hover:border-red-600/50 transition-all duration-300 group overflow-hidden glass h-full">
                            <CardContent className="p-0 relative aspect-[2/3]">
                                <img
                                    src={item.movie_poster}
                                    alt={item.movie_title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />

                                {/* Overlay on Hover */}
                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-3">
                                    <Button
                                        size="sm"
                                        className="bg-red-600 hover:bg-red-700 text-white"
                                        onClick={() => onSelect(item)}
                                    >
                                        <Play className="h-4 w-4 mr-2" />
                                        View Details
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant="ghost"
                                        className="text-white hover:text-red-400 hover:bg-red-900/20"
                                        onClick={() => onRemove(item.tmdb_id)}
                                    >
                                        <Trash2 className="h-4 w-4 mr-2" />
                                        Remove
                                    </Button>
                                </div>

                                {/* Info Overlay (Always visible) */}
                                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black to-transparent pointer-events-none">
                                    <h4 className="text-white font-bold text-sm line-clamp-1">{item.movie_title}</h4>
                                    <div className="flex items-center justify-between mt-1">
                                        <span className="text-xs text-gray-400">{item.movie_year}</span>
                                        <div className="flex items-center gap-1">
                                            <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                                            <span className="text-xs text-yellow-500 font-bold">{item.rating}</span>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
}
