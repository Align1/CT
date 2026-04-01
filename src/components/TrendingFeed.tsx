import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { trendingService, type TrendingIdentity } from '@/services/trendingService';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Clock, TrendingUp } from 'lucide-react';

export default function TrendingFeed() {
    const [identities, setIdentities] = useState<TrendingIdentity[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTrending = async () => {
            setLoading(true);
            const data = await trendingService.getTrendingIdentities();
            setIdentities(data);
            setLoading(false);
        };

        fetchTrending();

        // Refresh every 30 seconds for that "live" feel
        const interval = setInterval(fetchTrending, 30000);
        return () => clearInterval(interval);
    }, []);

    const getTimeAgo = (dateString: string) => {
        const now = new Date();
        const then = new Date(dateString);
        const seconds = Math.floor((now.getTime() - then.getTime()) / 1000);

        if (seconds < 60) return 'Just now';
        if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
        if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
        return then.toLocaleDateString();
    };

    if (loading && identities.length === 0) {
        return (
            <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
                {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="min-w-[200px] h-[300px] rounded-xl bg-gray-900 animate-pulse" />
                ))}
            </div>
        );
    }

    return (
        <div className="relative">
            <div className="flex items-center gap-2 mb-6">
                <TrendingUp className="h-5 w-5 text-red-500" />
                <h3 className="text-xl font-bold text-white">Latest Identities</h3>
                <Badge variant="outline" className="ml-auto border-red-500/50 text-red-400 animate-pulse">
                    LIVE
                </Badge>
            </div>

            <div className="flex gap-4 overflow-x-auto pb-6 no-scrollbar snap-x cursor-grab active:cursor-grabbing">
                <AnimatePresence mode="popLayout">
                    {identities.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="min-w-[200px] xs:min-w-[240px] snap-center"
                        >
                            <Card className="bg-gray-900/50 border-gray-800 hover:border-red-600/50 transition-all duration-500 group overflow-hidden glass">
                                <CardContent className="p-0 relative aspect-[2/3] bg-gray-800">
                                    {item.movie_poster ? (
                                        <img
                                            src={item.movie_poster}
                                            alt={item.movie_title}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                            onError={(e) => {
                                                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1489599735734-79b4f9ab7c34?w=400&q=80';
                                            }}
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center bg-gray-900">
                                            <Sparkles className="h-8 w-8 text-gray-700" />
                                        </div>
                                    )}

                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

                                    {/* Content */}
                                    <div className="absolute bottom-0 left-0 right-0 p-4">
                                        <div className="flex items-center gap-1 mb-1">
                                            <Sparkles className="h-3 w-3 text-red-500" />
                                            <span className="text-[10px] font-bold text-red-400 uppercase tracking-wider">
                                                NEW MATCH
                                            </span>
                                        </div>

                                        <h4 className="text-white font-bold text-sm sm:text-base line-clamp-1 mb-1">
                                            {item.movie_title}
                                        </h4>

                                        <div className="flex items-center justify-between mt-2">
                                            <div className="flex items-center gap-1 text-[10px] text-gray-400">
                                                <Clock className="h-3 w-3" />
                                                {getTimeAgo(item.created_at)}
                                            </div>
                                            <Badge className="bg-red-600/20 text-red-400 border-0 text-[10px]">
                                                {Math.round(item.confidence * 100)}% Match
                                            </Badge>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* Scroll indicator gradient */}
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-black to-transparent pointer-events-none z-10 md:hidden" />
        </div>
    );
}
