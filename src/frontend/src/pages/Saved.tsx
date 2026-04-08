import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowDownUp,
  Bookmark,
  BookmarkX,
  Flame,
  LogIn,
  Music2,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { EmptyState } from "../components/EmptyState";
import { LoadingSpinner } from "../components/LoadingSpinner";
import { PlaylistCard } from "../components/PlaylistCard";
import { useAuth } from "../hooks/use-auth";
import {
  MOCK_FEED,
  useLikePlaylist,
  useSavePlaylist,
  useSavedPlaylists,
} from "../hooks/useQueries";
import type { FeedPlaylist } from "../types";

type SortOption = "date" | "popular";

// Mock saved playlists (pre-saved items from MOCK_FEED + extra mock data)
const MOCK_SAVED: FeedPlaylist[] = [
  { ...MOCK_FEED[2], isSaved: true, savedAt: Date.now() - 1000 * 60 * 60 * 2 },
  { ...MOCK_FEED[5], isSaved: true, savedAt: Date.now() - 1000 * 60 * 60 * 24 },
  { ...MOCK_FEED[0], isSaved: true, savedAt: Date.now() - 1000 * 60 * 60 * 48 },
  { ...MOCK_FEED[1], isSaved: true, savedAt: Date.now() - 1000 * 60 * 60 * 72 },
  { ...MOCK_FEED[4], isSaved: true, savedAt: Date.now() - 1000 * 60 * 60 * 96 },
] as (FeedPlaylist & { savedAt: number })[];

function LoginPrompt({ onLogin }: { onLogin: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col items-center justify-center gap-6 py-20 px-6"
      data-ocid="saved-login-prompt"
    >
      <div className="relative">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 ring-1 ring-primary/20">
          <Bookmark className="h-9 w-9 text-primary" />
        </div>
        <div className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-card border border-border">
          <LogIn className="h-3.5 w-3.5 text-muted-foreground" />
        </div>
      </div>

      <div className="text-center space-y-2 max-w-sm">
        <h2 className="font-display font-bold text-2xl text-foreground">
          Your saved playlists live here
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Sign in to bookmark playlists, revisit your favorites, and build your
          personal music library.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          size="lg"
          className="gap-2"
          onClick={onLogin}
          data-ocid="saved-login-btn"
        >
          <LogIn className="h-4 w-4" />
          Sign in with Internet Identity
        </Button>
        <Button
          variant="outline"
          size="lg"
          onClick={() => window.history.back()}
        >
          Go back
        </Button>
      </div>

      {/* Teaser grid */}
      <div className="mt-4 w-full max-w-lg">
        <p className="text-xs text-center text-muted-foreground mb-3">
          Popular saves right now
        </p>
        <div className="grid grid-cols-3 gap-2 opacity-50 blur-[1.5px] pointer-events-none select-none">
          {MOCK_FEED.slice(0, 3).map((p) => (
            <div
              key={p.id}
              className="aspect-square rounded-lg overflow-hidden bg-muted"
            >
              {p.coverUrl ? (
                <img
                  src={p.coverUrl}
                  alt=""
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="h-full w-full flex items-center justify-center">
                  <Music2 className="h-6 w-6 text-muted-foreground" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

interface SavedCardProps {
  playlist: FeedPlaylist;
  onLike: (id: string, liked: boolean) => void;
  onUnsave: (id: string) => void;
  index: number;
}

function SavedCard({ playlist, onLike, onUnsave, index }: SavedCardProps) {
  return (
    <motion.div
      key={playlist.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, delay: index * 0.07 }}
      className="relative group"
      data-ocid="saved-playlist-card"
    >
      <PlaylistCard
        playlist={playlist}
        onLike={onLike}
        onSave={(id) => onUnsave(id)}
      />
      {/* Unsave overlay button */}
      <button
        type="button"
        onClick={() => onUnsave(playlist.id)}
        aria-label={`Unsave ${playlist.title}`}
        className={cn(
          "absolute top-2 right-2 z-10",
          "flex items-center gap-1.5 rounded-full px-2.5 py-1",
          "bg-black/70 backdrop-blur-sm text-xs font-medium text-foreground",
          "border border-white/10 hover:bg-destructive hover:border-destructive/60 hover:text-destructive-foreground",
          "opacity-0 group-hover:opacity-100 transition-all duration-200",
          "focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        )}
        data-ocid="unsave-btn"
      >
        <BookmarkX className="h-3.5 w-3.5" />
        Unsave
      </button>
    </motion.div>
  );
}

export default function Saved() {
  const navigate = useNavigate();
  const { isAuthenticated, login } = useAuth();
  const { data: serverPlaylists, isLoading } = useSavedPlaylists();
  const { mutate: likePlaylist } = useLikePlaylist();
  const { mutate: savePlaylist } = useSavePlaylist();

  const [sortBy, setSortBy] = useState<SortOption>("date");
  // Local unsaved IDs for optimistic UI
  const [unsavedIds, setUnsavedIds] = useState<Set<string>>(new Set());

  // Merge server playlists with mock (server returns empty currently)
  const rawPlaylists: FeedPlaylist[] = useMemo(() => {
    const base =
      serverPlaylists && serverPlaylists.length > 0
        ? serverPlaylists
        : MOCK_SAVED;
    return base.filter((p) => !unsavedIds.has(p.id));
  }, [serverPlaylists, unsavedIds]);

  const sorted = useMemo(() => {
    if (sortBy === "popular") {
      return [...rawPlaylists].sort((a, b) => b.likeCount - a.likeCount);
    }
    // date saved — preserve original order (newest first by default)
    return rawPlaylists;
  }, [rawPlaylists, sortBy]);

  function handleUnsave(id: string) {
    setUnsavedIds((prev) => new Set([...prev, id]));
    savePlaylist({ id, saved: false });
  }

  function handleLike(id: string, liked: boolean) {
    likePlaylist({ id, liked });
  }

  if (!isAuthenticated) {
    return (
      <div className="max-w-3xl mx-auto" data-ocid="saved-page">
        <LoginPrompt onLogin={login} />
      </div>
    );
  }

  return (
    <div
      className="flex flex-col gap-6 p-4 lg:p-6 max-w-7xl mx-auto"
      data-ocid="saved-page"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
            <Bookmark className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="font-display font-bold text-xl text-foreground leading-tight">
              Saved Playlists
            </h1>
            {!isLoading && (
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">
                  {sorted.length}
                </span>{" "}
                saved {sorted.length === 1 ? "playlist" : "playlists"}
              </p>
            )}
          </div>
          {!isLoading && sorted.length > 0 && (
            <Badge
              variant="secondary"
              className="ml-1 font-semibold tabular-nums"
              data-ocid="saved-count-badge"
            >
              {sorted.length}
            </Badge>
          )}
        </div>

        {/* Sort toggle */}
        {sorted.length > 0 && (
          <div
            className="flex items-center gap-1 rounded-lg border border-border bg-muted/40 p-1"
            aria-label="Sort playlists"
            data-ocid="saved-sort-toggle"
          >
            <ArrowDownUp className="h-3.5 w-3.5 text-muted-foreground ml-1.5 shrink-0" />
            <button
              type="button"
              onClick={() => setSortBy("date")}
              className={cn(
                "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                sortBy === "date"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
              data-ocid="sort-date-btn"
            >
              <Bookmark className="h-3 w-3" />
              Date Saved
            </button>
            <button
              type="button"
              onClick={() => setSortBy("popular")}
              className={cn(
                "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                sortBy === "popular"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
              data-ocid="sort-popular-btn"
            >
              <TrendingUp className="h-3 w-3" />
              Most Popular
            </button>
          </div>
        )}
      </motion.div>

      {/* Content */}
      {isLoading ? (
        <div className="flex h-[40vh] items-center justify-center">
          <LoadingSpinner size="lg" label="Loading saved playlists..." />
        </div>
      ) : sorted.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <EmptyState
            icon={Bookmark}
            title="Nothing saved yet"
            description="Discover playlists you love and hit the bookmark icon to save them here for instant access."
            action={{
              label: "Explore Trending",
              onClick: () => navigate({ to: "/trending" }),
            }}
          />

          {/* Discovery nudge */}
          <div className="mt-8 rounded-xl border border-border bg-card p-5">
            <div className="flex items-center gap-2 mb-3">
              <Flame className="h-4 w-4 text-accent" />
              <span className="text-sm font-semibold text-foreground">
                Trending now
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {MOCK_FEED.slice(0, 3).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => navigate({ to: `/playlist/${p.id}` })}
                  className="flex items-center gap-2.5 rounded-lg p-2 hover:bg-muted/60 transition-colors text-left"
                >
                  <div className="h-10 w-10 shrink-0 rounded-md overflow-hidden bg-muted">
                    {p.coverUrl ? (
                      <img
                        src={p.coverUrl}
                        alt={p.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center">
                        <Music2 className="h-4 w-4 text-muted-foreground" />
                      </div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-foreground truncate">
                      {p.title}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {p.likeCount.toLocaleString()} likes
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      ) : (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"
          data-ocid="saved-playlists-grid"
        >
          {sorted.map((playlist, i) => (
            <SavedCard
              key={playlist.id}
              playlist={playlist}
              onLike={handleLike}
              onUnsave={handleUnsave}
              index={i}
            />
          ))}
        </div>
      )}
    </div>
  );
}
