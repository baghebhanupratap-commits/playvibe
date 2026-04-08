import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { useNavigate } from "@tanstack/react-router";
import {
  Bookmark,
  ChevronDown,
  Eye,
  Flame,
  Heart,
  Music2,
  Trophy,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { EmptyState } from "../components/EmptyState";
import { EngagementBar } from "../components/EngagementBar";
import { UserAvatar } from "../components/UserAvatar";
import {
  useLikePlaylist,
  useSavePlaylist,
  useTrending,
} from "../hooks/useQueries";
import type { FeedPlaylist } from "../types";

// ─── Types ───────────────────────────────────────────────────────────────────

type TimeFilter = "today" | "week" | "all";

const TIME_FILTERS: { key: TimeFilter; label: string }[] = [
  { key: "today", label: "Today" },
  { key: "week", label: "This Week" },
  { key: "all", label: "All Time" },
];

const PAGE_SIZE = 6;

// ─── Helpers ─────────────────────────────────────────────────────────────────

function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}

interface RankBadgeConfig {
  label: string;
  className: string;
}

function getRankBadge(rank: number): RankBadgeConfig | null {
  if (rank === 1)
    return {
      label: "#1",
      className:
        "bg-amber-500/20 text-amber-400 border-amber-500/40 shadow-[0_0_12px_rgba(245,158,11,0.3)]",
    };
  if (rank === 2)
    return {
      label: "#2",
      className: "bg-slate-400/20 text-slate-300 border-slate-400/40",
    };
  if (rank === 3)
    return {
      label: "#3",
      className: "bg-orange-700/20 text-orange-400 border-orange-700/40",
    };
  return null;
}

// ─── Trending Card ────────────────────────────────────────────────────────────

interface TrendingCardProps {
  playlist: FeedPlaylist;
  rank: number;
  onLike?: (id: string, liked: boolean) => void;
  onSave?: (id: string, saved: boolean) => void;
  delay?: number;
}

function TrendingCard({
  playlist,
  rank,
  onLike,
  onSave,
  delay = 0,
}: TrendingCardProps) {
  const navigate = useNavigate();
  const badge = getRankBadge(rank);
  const isTopThree = rank <= 3;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay }}
      className={cn(
        "group relative flex flex-col rounded-xl bg-card border overflow-hidden transition-smooth",
        isTopThree
          ? "border-primary/30 hover:border-primary/60 hover:shadow-elevated"
          : "border-border hover:border-primary/30 hover:shadow-elevated",
      )}
      data-ocid="trending-card"
    >
      {/* Top accent line for top 3 */}
      {isTopThree && (
        <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent opacity-80 z-10" />
      )}

      {/* Cover */}
      <button
        type="button"
        className="relative w-full overflow-hidden aspect-[16/9]"
        onClick={() => navigate({ to: `/playlist/${playlist.id}` })}
        aria-label={`View playlist: ${playlist.title}`}
      >
        {playlist.coverUrl ? (
          <img
            src={playlist.coverUrl}
            alt={playlist.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-muted flex items-center justify-center">
            <Music2 className="h-10 w-10 text-muted-foreground" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

        {/* Rank badge */}
        {badge && (
          <div
            className={cn(
              "absolute top-3 left-3 px-2.5 py-1 rounded-md text-sm font-bold border font-display tracking-wide",
              badge.className,
            )}
          >
            {badge.label}
          </div>
        )}

        {/* Song count */}
        <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur-sm rounded-md px-2 py-0.5 text-xs text-foreground font-medium">
          {playlist.songCount} songs
        </div>
      </button>

      {/* Body */}
      <div className="flex flex-col gap-3 p-4">
        {/* Title */}
        <button
          type="button"
          className="text-left w-full"
          onClick={() => navigate({ to: `/playlist/${playlist.id}` })}
        >
          <h3 className="font-display font-bold text-card-foreground truncate group-hover:text-primary transition-colors text-base leading-tight">
            {playlist.title}
          </h3>
          <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">
            {playlist.description}
          </p>
        </button>

        {/* Big engagement metrics */}
        <div className="grid grid-cols-3 gap-2 py-2.5 border-y border-border/60">
          <div
            className="flex flex-col items-center gap-0.5"
            data-ocid="trending-stat-likes"
          >
            <div className="flex items-center gap-1">
              <Heart
                className={cn(
                  "h-3.5 w-3.5",
                  playlist.isLiked
                    ? "fill-primary text-primary"
                    : "text-muted-foreground",
                )}
              />
              <span className="text-base font-bold font-display text-card-foreground">
                {formatCount(playlist.likeCount)}
              </span>
            </div>
            <span className="text-[10px] text-muted-foreground uppercase tracking-wide">
              Likes
            </span>
          </div>
          <div
            className="flex flex-col items-center gap-0.5 border-x border-border/60"
            data-ocid="trending-stat-saves"
          >
            <div className="flex items-center gap-1">
              <Bookmark
                className={cn(
                  "h-3.5 w-3.5",
                  playlist.isSaved
                    ? "fill-primary text-primary"
                    : "text-muted-foreground",
                )}
              />
              <span className="text-base font-bold font-display text-card-foreground">
                {formatCount(playlist.saveCount)}
              </span>
            </div>
            <span className="text-[10px] text-muted-foreground uppercase tracking-wide">
              Saves
            </span>
          </div>
          <div
            className="flex flex-col items-center gap-0.5"
            data-ocid="trending-stat-views"
          >
            <div className="flex items-center gap-1">
              <Eye className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="text-base font-bold font-display text-card-foreground">
                {formatCount(playlist.viewCount)}
              </span>
            </div>
            <span className="text-[10px] text-muted-foreground uppercase tracking-wide">
              Views
            </span>
          </div>
        </div>

        {/* Creator + actions */}
        <div className="flex items-center justify-between">
          <button
            type="button"
            className="flex items-center gap-1.5 min-w-0"
            onClick={() => navigate({ to: `/profile/${playlist.creator.id}` })}
            aria-label={`View ${playlist.creator.displayName}'s profile`}
          >
            <UserAvatar
              displayName={playlist.creator.displayName}
              avatarUrl={playlist.creator.avatarUrl}
              size="xs"
            />
            <span className="text-xs text-muted-foreground hover:text-primary transition-colors truncate max-w-[120px]">
              {playlist.creator.displayName}
            </span>
          </button>
          <EngagementBar
            playlistId={playlist.id}
            likeCount={playlist.likeCount}
            saveCount={playlist.saveCount}
            viewCount={playlist.viewCount}
            isLiked={playlist.isLiked}
            isSaved={playlist.isSaved}
            onLike={onLike}
            onSave={onSave}
            compact
          />
        </div>
      </div>
    </motion.article>
  );
}

// ─── Card Skeleton ────────────────────────────────────────────────────────────

function TrendingCardSkeleton() {
  return (
    <div className="rounded-xl bg-card border border-border overflow-hidden">
      <Skeleton className="aspect-[16/9] w-full" />
      <div className="p-4 flex flex-col gap-3">
        <div className="flex flex-col gap-1.5">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-full" />
        </div>
        <div className="grid grid-cols-3 gap-2 py-2 border-y border-border/60">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <Skeleton className="h-5 w-12" />
              <Skeleton className="h-2.5 w-8" />
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Skeleton className="h-6 w-6 rounded-full" />
            <Skeleton className="h-3 w-20" />
          </div>
          <Skeleton className="h-6 w-20" />
        </div>
      </div>
    </div>
  );
}

const SKELETON_KEYS = ["sk-a", "sk-b", "sk-c", "sk-d", "sk-e", "sk-f"] as const;

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function TrendingPage() {
  const [timeFilter, setTimeFilter] = useState<TimeFilter>("all");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const { data: allPlaylists = [], isLoading } = useTrending(0, 100);
  const likeMutation = useLikePlaylist();
  const saveMutation = useSavePlaylist();

  const filtered = useMemo<FeedPlaylist[]>(() => {
    if (timeFilter === "today") {
      return [...allPlaylists]
        .sort((a, b) => b.likeCount - a.likeCount)
        .slice(0, Math.ceil(allPlaylists.length * 0.6));
    }
    if (timeFilter === "week") {
      return [...allPlaylists].sort((a, b) => b.saveCount - a.saveCount);
    }
    return [...allPlaylists].sort((a, b) => b.viewCount - a.viewCount);
  }, [allPlaylists, timeFilter]);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  function handleLike(id: string, liked: boolean) {
    likeMutation.mutate({ id, liked });
  }
  function handleSave(id: string, saved: boolean) {
    saveMutation.mutate({ id, saved });
  }
  function handleLoadMore() {
    setVisibleCount((c) => c + PAGE_SIZE);
  }
  function handleFilterChange(f: TimeFilter) {
    setTimeFilter(f);
    setVisibleCount(PAGE_SIZE);
  }

  return (
    <div
      className="flex flex-col gap-6 py-6 px-4 max-w-6xl mx-auto w-full"
      data-ocid="trending-page"
    >
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-accent/20 border border-accent/30 shrink-0">
            <Flame className="h-5 w-5 text-accent" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">
              Trending
            </h1>
            <p className="text-sm text-muted-foreground">
              Most popular playlists globally
            </p>
          </div>
        </div>

        {/* Time filter */}
        <div
          className="flex items-center gap-1 bg-muted/60 border border-border rounded-lg p-1 self-start sm:self-auto shrink-0"
          role="tablist"
          aria-label="Time period filter"
          data-ocid="trending-filter-tabs"
        >
          {TIME_FILTERS.map((f) => (
            <button
              type="button"
              key={f.key}
              role="tab"
              aria-selected={timeFilter === f.key}
              onClick={() => handleFilterChange(f.key)}
              className={cn(
                "px-3 py-1.5 rounded-md text-sm font-medium transition-smooth whitespace-nowrap",
                timeFilter === f.key
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted",
              )}
              data-ocid={`trending-filter-${f.key}`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SKELETON_KEYS.map((k) => (
            <TrendingCardSkeleton key={k} />
          ))}
        </div>
      ) : visible.length === 0 ? (
        <EmptyState
          icon={Flame}
          title="No trending playlists"
          description="Nothing trending yet for this time period. Check back soon!"
        />
      ) : (
        <>
          {/* Top 3 podium section on desktop */}
          {visible.length >= 3 && (
            <>
              <div className="hidden md:grid grid-cols-3 gap-4">
                {visible.slice(0, 3).map((playlist, i) => (
                  <TrendingCard
                    key={`top-${playlist.id}`}
                    playlist={playlist}
                    rank={i + 1}
                    onLike={handleLike}
                    onSave={handleSave}
                    delay={i * 0.07}
                  />
                ))}
              </div>

              {/* Divider */}
              <div className="hidden md:flex items-center gap-3">
                <div className="h-px flex-1 bg-border" />
                <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground font-semibold uppercase tracking-widest">
                  <Trophy className="h-3.5 w-3.5" />
                  Rising Charts
                </div>
                <div className="h-px flex-1 bg-border" />
              </div>
            </>
          )}

          {/* Mobile: all cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:hidden">
            {visible.map((playlist, i) => (
              <TrendingCard
                key={playlist.id}
                playlist={playlist}
                rank={i + 1}
                onLike={handleLike}
                onSave={handleSave}
                delay={Math.min(i, 5) * 0.06}
              />
            ))}
          </div>

          {/* Desktop: rest after top 3 */}
          <AnimatePresence>
            <div className="hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {visible.slice(3).map((playlist, i) => (
                <TrendingCard
                  key={playlist.id}
                  playlist={playlist}
                  rank={i + 4}
                  onLike={handleLike}
                  onSave={handleSave}
                  delay={Math.min(i, 4) * 0.06}
                />
              ))}
            </div>
          </AnimatePresence>
        </>
      )}

      {/* Count + Load More */}
      {!isLoading && visible.length > 0 && (
        <div className="flex flex-col items-center gap-4 pt-2 pb-4">
          <p
            className="text-sm text-muted-foreground"
            data-ocid="trending-count"
          >
            Showing{" "}
            <span className="font-semibold text-foreground">
              {visible.length}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-foreground">
              {filtered.length}
            </span>{" "}
            trending playlists
          </p>
          {hasMore && (
            <Button
              variant="outline"
              size="lg"
              onClick={handleLoadMore}
              className="gap-2 min-w-[180px]"
              data-ocid="trending-load-more"
            >
              <ChevronDown className="h-4 w-4" />
              Load more
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
