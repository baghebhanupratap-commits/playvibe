import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import {
  Music2,
  Search,
  Sparkles,
  TrendingUp,
  UserPlus,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { SiApplemusic, SiSpotify } from "react-icons/si";
import { EmptyState } from "../components/EmptyState";
import { LoadingSpinner } from "../components/LoadingSpinner";
import { PlaylistCard } from "../components/PlaylistCard";
import { useAuth } from "../hooks/use-auth";
import {
  MOCK_FEED,
  useHomeFeed,
  useLikePlaylist,
  useSavePlaylist,
  useSearchPlaylists,
  useTrending,
} from "../hooks/useQueries";
import type { FeedPlaylist } from "../types";

// ─── Famous artist registry ──────────────────────────────────────────────────

const FAMOUS_ARTISTS: Record<
  string,
  { label: string; icon: React.ReactNode; color: string }
> = {
  "Burna Boy": {
    label: "Verified Artist",
    icon: <SiSpotify className="h-3 w-3" />,
    color: "bg-green-500/20 text-green-400 border-green-500/30",
  },
  "Travis Scott": {
    label: "Verified Artist",
    icon: <SiSpotify className="h-3 w-3" />,
    color: "bg-green-500/20 text-green-400 border-green-500/30",
  },
  "Frank Ocean": {
    label: "Verified Artist",
    icon: <SiApplemusic className="h-3 w-3" />,
    color: "bg-pink-500/20 text-pink-400 border-pink-500/30",
  },
  "Central Cee": {
    label: "Verified Artist",
    icon: <SiSpotify className="h-3 w-3" />,
    color: "bg-green-500/20 text-green-400 border-green-500/30",
  },
};

// Famous display names (curators / DJs)
const FAMOUS_CURATORS = new Set([
  "Michkamiomo",
  "bornhzdert",
  "wavekingz",
  "synthiomo",
]);

// ─── Sub-components ──────────────────────────────────────────────────────────

function CreatorBadge({ displayName }: { displayName: string }) {
  const info = FAMOUS_ARTISTS[displayName];
  if (info) {
    return (
      <Badge
        variant="outline"
        className={`inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 ${info.color}`}
      >
        {info.icon}
        {info.label}
      </Badge>
    );
  }
  if (FAMOUS_CURATORS.has(displayName)) {
    return (
      <Badge
        variant="outline"
        className="inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 bg-primary/10 text-primary border-primary/30"
      >
        <Zap className="h-2.5 w-2.5" />
        Top Curator
      </Badge>
    );
  }
  return null;
}

function CardSkeleton() {
  return (
    <div className="rounded-xl bg-card border border-border overflow-hidden">
      <Skeleton className="aspect-[4/3] w-full" />
      <div className="p-3 flex flex-col gap-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-1/2" />
        <div className="flex gap-2 pt-1">
          <Skeleton className="h-7 w-16" />
          <Skeleton className="h-7 w-16" />
          <Skeleton className="h-7 w-16" />
        </div>
      </div>
    </div>
  );
}

function FeedSkeletons() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
      {(["a", "b", "c", "d", "e", "f"] as const).map((k) => (
        <CardSkeleton key={k} />
      ))}
    </div>
  );
}

function HeroSection({ onLogin }: { onLogin: () => void }) {
  const navigate = useNavigate();
  return (
    <motion.section
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-2xl bg-card border border-border p-8 md:p-12"
      data-ocid="hero-section"
    >
      {/* Decorative gradient blobs */}
      <div className="pointer-events-none absolute -top-16 -right-16 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 -left-8 h-48 w-48 rounded-full bg-accent/10 blur-3xl" />

      <div className="relative flex flex-col md:flex-row items-center gap-8">
        {/* Text */}
        <div className="flex-1 text-center md:text-left">
          <Badge
            variant="outline"
            className="mb-4 inline-flex items-center gap-1.5 border-primary/30 text-primary bg-primary/5"
          >
            <Sparkles className="h-3 w-3" />
            Music discovery, reimagined
          </Badge>
          <h1 className="font-display font-bold text-3xl md:text-4xl text-foreground leading-tight mb-3">
            Your social playlist hub
          </h1>
          <p className="text-muted-foreground text-base max-w-md mb-6">
            Follow your favourite curators, discover trending playlists, and
            share your taste with the world — like Instagram for music.
          </p>
          <div className="flex flex-wrap items-center gap-3 justify-center md:justify-start">
            <Button
              size="lg"
              onClick={onLogin}
              className="gap-2"
              data-ocid="hero-login-btn"
            >
              <UserPlus className="h-4 w-4" />
              Sign in with Internet Identity
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate({ to: "/trending" })}
              className="gap-2"
              data-ocid="hero-trending-btn"
            >
              <TrendingUp className="h-4 w-4" />
              Browse trending
            </Button>
          </div>
        </div>

        {/* Mini feed preview */}
        <div className="hidden md:grid grid-cols-2 gap-2 w-56 shrink-0 opacity-80 pointer-events-none select-none">
          {MOCK_FEED.slice(0, 4).map((p) => (
            <div
              key={p.id}
              className="rounded-lg bg-muted overflow-hidden aspect-square"
            >
              {p.coverUrl ? (
                <img
                  src={p.coverUrl}
                  alt={p.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Music2 className="h-6 w-6 text-muted-foreground" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

// ─── Search bar with debounce ─────────────────────────────────────────────────

function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

// ─── Page ────────────────────────────────────────────────────────────────────

const PAGE_SIZE = 6;

export default function Home() {
  const { isAuthenticated, isInitializing, login } = useAuth();
  const navigate = useNavigate();

  const [searchInput, setSearchInput] = useState("");
  const debouncedQuery = useDebounce(searchInput, 350);

  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Queries
  const { data: feedData, isLoading: feedLoading } = useHomeFeed();
  const { data: trendingData, isLoading: trendingLoading } = useTrending();
  const { data: searchData, isLoading: searchLoading } =
    useSearchPlaylists(debouncedQuery);

  const { mutate: likePlaylist } = useLikePlaylist();
  const { mutate: savePlaylist } = useSavePlaylist();

  // Determine which dataset to display
  const isSearchActive = debouncedQuery.trim().length > 0;

  const allPlaylists: FeedPlaylist[] = useMemo(() => {
    if (isSearchActive) return searchData ?? [];
    if (isAuthenticated && feedData && feedData.length > 0) return feedData;
    return trendingData ?? [];
  }, [isSearchActive, searchData, isAuthenticated, feedData, trendingData]);

  const visiblePlaylists = useMemo(
    () => allPlaylists.slice(0, visibleCount),
    [allPlaylists, visibleCount],
  );
  const hasMore = visibleCount < allPlaylists.length;

  const isLoading = isSearchActive
    ? searchLoading
    : feedLoading || trendingLoading;

  // Reset pagination when dataset changes
  const prevQueryRef = useRef(debouncedQuery);
  useEffect(() => {
    if (prevQueryRef.current !== debouncedQuery) {
      setVisibleCount(PAGE_SIZE);
      prevQueryRef.current = debouncedQuery;
    }
  }, [debouncedQuery]);

  const handleLike = useCallback(
    (id: string, liked: boolean) => likePlaylist({ id, liked }),
    [likePlaylist],
  );
  const handleSave = useCallback(
    (id: string, saved: boolean) => savePlaylist({ id, saved }),
    [savePlaylist],
  );

  const sectionTitle = isSearchActive
    ? `Results for "${debouncedQuery}"`
    : isAuthenticated
      ? "For You"
      : "Trending Now";

  const sectionIcon = isSearchActive ? (
    <Search className="h-5 w-5 text-primary" />
  ) : isAuthenticated ? (
    <Sparkles className="h-5 w-5 text-primary" />
  ) : (
    <TrendingUp className="h-5 w-5 text-primary" />
  );

  // Show initializing skeleton
  if (isInitializing) {
    return (
      <div className="flex flex-col gap-6 p-4 lg:p-6">
        <Skeleton className="h-10 w-full max-w-xl rounded-xl" />
        <FeedSkeletons />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6" data-ocid="home-page">
      {/* Search bar */}
      <div className="relative w-full max-w-xl" data-ocid="search-bar">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
        <Input
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Search playlists, artists, curators…"
          className="pl-9 bg-card border-border focus:border-primary/50"
          data-ocid="search-input"
          aria-label="Search playlists"
        />
        {searchInput && (
          <button
            type="button"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors text-xs"
            onClick={() => setSearchInput("")}
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>

      {/* Hero for unauthenticated, non-searching users */}
      {!isAuthenticated && !isSearchActive && <HeroSection onLogin={login} />}

      {/* Section header */}
      <div
        className="flex items-center justify-between"
        data-ocid="feed-header"
      >
        <div className="flex items-center gap-2">
          {sectionIcon}
          <h1 className="font-display font-bold text-xl text-foreground">
            {sectionTitle}
          </h1>
          {!isSearchActive && (
            <Badge variant="secondary" className="text-xs font-mono">
              {allPlaylists.length}
            </Badge>
          )}
        </div>
        {!isAuthenticated && !isSearchActive && (
          <button
            type="button"
            className="text-xs text-muted-foreground hover:text-primary transition-colors underline underline-offset-2"
            onClick={() => navigate({ to: "/trending" })}
            data-ocid="view-all-trending-link"
          >
            View all trending →
          </button>
        )}
        {isAuthenticated && !isSearchActive && (
          <p className="text-xs text-muted-foreground">Updated just now</p>
        )}
      </div>

      {/* Content area */}
      {isLoading ? (
        <FeedSkeletons />
      ) : visiblePlaylists.length === 0 ? (
        isSearchActive ? (
          <EmptyState
            icon={Search}
            title="No results found"
            description={`No playlists matched "${debouncedQuery}". Try a different keyword.`}
            className="py-20"
          />
        ) : (
          <EmptyState
            icon={Music2}
            title="Your feed is empty"
            description="Follow creators to fill your feed. Or browse trending playlists to discover new music."
            action={{
              label: "Explore trending",
              onClick: () => navigate({ to: "/trending" }),
            }}
            className="py-20"
          />
        )
      ) : (
        <>
          <div
            className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"
            data-ocid="feed-grid"
          >
            {visiblePlaylists.map((playlist, i) => (
              <motion.div
                key={playlist.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: Math.min(i, 5) * 0.07 }}
              >
                {/* Creator badge overlay */}
                <div className="relative">
                  <CreatorBadgeOverlay
                    displayName={playlist.creator.displayName}
                  />
                  <PlaylistCard
                    playlist={playlist}
                    onLike={handleLike}
                    onSave={handleSave}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Load more */}
          {hasMore && (
            <div
              className="flex justify-center pt-2"
              data-ocid="load-more-section"
            >
              <Button
                variant="outline"
                size="lg"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="gap-2 min-w-[180px]"
                data-ocid="load-more-btn"
              >
                <Music2 className="h-4 w-4" />
                Load more playlists
              </Button>
            </div>
          )}

          {!hasMore && allPlaylists.length > PAGE_SIZE && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center text-xs text-muted-foreground py-4"
            >
              You've seen all {allPlaylists.length} playlists
            </motion.p>
          )}
        </>
      )}
    </div>
  );
}

// ─── Creator badge overlaid on PlaylistCard ───────────────────────────────────

function CreatorBadgeOverlay({ displayName }: { displayName: string }) {
  const info = FAMOUS_ARTISTS[displayName];
  const isCurator = FAMOUS_CURATORS.has(displayName);

  if (!info && !isCurator) return null;

  return (
    <div className="absolute top-2 right-2 z-10 pointer-events-none">
      <CreatorBadge displayName={displayName} />
    </div>
  );
}
