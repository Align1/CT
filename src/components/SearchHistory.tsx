import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { History, Clock, Trash2, ExternalLink, Download, Filter, SortAsc, X, Film, FileVideo } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export interface SearchHistoryItem {
  id: string;
  timestamp: Date;
  inputType: 'file' | 'url';
  inputName: string;
  result?: {
    movieTitle: string;
    year: number;
    poster: string;
    confidence: number;
  };
}

interface SearchHistoryProps {
  history: SearchHistoryItem[];
  onClearHistory: () => void;
  onSelectItem: (item: SearchHistoryItem) => void;
  onDeleteItem?: (id: string) => void;
}

type FilterType = 'all' | 'matched' | 'unmatched' | 'file' | 'url';
type SortType = 'newest' | 'oldest' | 'confidence';

export default function SearchHistory({
  history = [],
  onClearHistory,
  onSelectItem,
  onDeleteItem
}: SearchHistoryProps) {
  const [showAll, setShowAll] = useState(false);
  const [filterType, setFilterType] = useState<FilterType>('all');
  const [sortType, setSortType] = useState<SortType>('newest');

  // Filter history
  const filteredHistory = history.filter(item => {
    if (filterType === 'all') return true;
    if (filterType === 'matched') return item.result !== undefined;
    if (filterType === 'unmatched') return item.result === undefined;
    if (filterType === 'file') return item.inputType === 'file';
    if (filterType === 'url') return item.inputType === 'url';
    return true;
  });

  // Sort history
  const sortedHistory = [...filteredHistory].sort((a, b) => {
    if (sortType === 'newest') {
      return b.timestamp.getTime() - a.timestamp.getTime();
    }
    if (sortType === 'oldest') {
      return a.timestamp.getTime() - b.timestamp.getTime();
    }
    if (sortType === 'confidence') {
      const aConf = a.result?.confidence || 0;
      const bConf = b.result?.confidence || 0;
      return bConf - aConf;
    }
    return 0;
  });

  const displayedHistory = showAll ? sortedHistory : sortedHistory.slice(0, 5);

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));

    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;

    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;

    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;

    const diffInWeeks = Math.floor(diffInDays / 7);
    if (diffInWeeks < 4) return `${diffInWeeks}w ago`;

    return date.toLocaleDateString();
  };

  const handleExportHistory = () => {
    const exportData = history.map(item => ({
      timestamp: item.timestamp.toISOString(),
      inputType: item.inputType,
      inputName: item.inputName,
      movieTitle: item.result?.movieTitle || 'No match',
      year: item.result?.year || 'N/A',
      confidence: item.result?.confidence ? `${Math.round(item.result.confidence * 100)}%` : 'N/A'
    }));

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cliptrace-history-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDeleteItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (onDeleteItem) {
      onDeleteItem(id);
    }
  };

  if (history.length === 0) {
    return (
      <motion.div
        className="w-full max-w-4xl mx-auto px-4 sm:px-6 bg-black"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="bg-gray-900 border-gray-700">
          <CardContent className="p-8 sm:p-12 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <History className="h-12 w-12 sm:h-16 sm:w-16 text-gray-600 mx-auto mb-4" />
            </motion.div>
            <motion.h3
              className="text-lg sm:text-xl text-white mb-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              No Search History Yet
            </motion.h3>
            <motion.p
              className="text-gray-400 text-sm sm:text-base"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Your analyzed clips will appear here
            </motion.p>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="w-full max-w-4xl mx-auto px-4 sm:px-6 bg-black"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="flex justify-between items-center mb-4 sm:mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
          <History className="h-5 w-5 sm:h-6 sm:w-6 text-red-500" />
          Search History
          <Badge variant="secondary" className="ml-2 bg-gray-800 text-gray-300">
            {history.length}
          </Badge>
        </h2>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            onClick={onClearHistory}
            variant="outline"
            size="sm"
            className="border-gray-700 text-gray-400 hover:text-white hover:bg-gray-800 text-xs sm:text-sm"
          >
            <Trash2 className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
            Clear All
          </Button>
        </motion.div>
      </motion.div>

      <div className="space-y-3 sm:space-y-4">
        <AnimatePresence mode="popLayout">
          {history.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50, height: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              layout
            >
              <motion.div
                whileHover={{ scale: 1.02, y: -2 }}
                transition={{ duration: 0.2 }}
              >
                <Card
                  className="bg-gray-900 border-gray-700 cursor-pointer hover:border-red-600 transition-all shadow-lg hover:shadow-red-600/20"
                  onClick={() => onSelectItem(item)}
                >
                  <CardContent className="p-3 sm:p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <motion.div
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.5 }}
                          >
                            <Film className="h-4 w-4 sm:h-5 sm:w-5 text-red-500 flex-shrink-0" />
                          </motion.div>
                          <h3 className="text-white font-medium text-sm sm:text-base truncate">
                            {item.result?.movieTitle || 'No Match'}
                          </h3>
                          {item.result && (
                            <Badge
                              variant="secondary"
                              className="bg-green-600/20 text-green-400 border-green-600/30 text-xs flex-shrink-0"
                            >
                              {Math.round(item.result.confidence * 100)}%
                            </Badge>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs text-gray-400">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {formatTimeAgo(item.timestamp)}
                          </span>
                          <span className="flex items-center gap-1">
                            <FileVideo className="h-3 w-3" />
                            {item.inputName}
                          </span>
                        </div>
                      </div>

                      <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                        <Button
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteItem && onDeleteItem(item.id);
                          }}
                          variant="ghost"
                          size="sm"
                          className="text-gray-400 hover:text-red-500 hover:bg-red-500/10 h-8 w-8 p-0"
                        >
                          <Trash2 className="h-3 w-3 sm:h-4 sm:w-4" />
                        </Button>
                      </motion.div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}