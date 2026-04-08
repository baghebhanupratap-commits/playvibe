import { c as createLucideIcon, u as useAuth, a as useNavigate, r as reactExports, b as useHomeFeed, d as useTrending, e as useSearchPlaylists, f as useLikePlaylist, g as useSavePlaylist, j as jsxRuntimeExports, S as Skeleton, h as Search, I as Input, m as motion, B as Button, U as UserPlus, M as MOCK_FEED } from "./index-2pAvMwX6.js";
import { B as Badge } from "./badge-4ux1jIIk.js";
import { S as SiSpotify, a as SiApplemusic } from "./index-OzSXE2W2.js";
import { E as EmptyState } from "./EmptyState-BxgWGVaC.js";
import { P as PlaylistCard } from "./PlaylistCard-e9hrgwUp.js";
import { M as Music2 } from "./music-2-Djz9AsCg.js";
import { T as TrendingUp } from "./trending-up-CgFYo3Ob.js";
import "./EngagementBar-CW6ArxM1.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
];
const Sparkles = createLucideIcon("sparkles", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
];
const Zap = createLucideIcon("zap", __iconNode);
const FAMOUS_ARTISTS = {
  "Burna Boy": {
    label: "Verified Artist",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(SiSpotify, { className: "h-3 w-3" }),
    color: "bg-green-500/20 text-green-400 border-green-500/30"
  },
  "Travis Scott": {
    label: "Verified Artist",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(SiSpotify, { className: "h-3 w-3" }),
    color: "bg-green-500/20 text-green-400 border-green-500/30"
  },
  "Frank Ocean": {
    label: "Verified Artist",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(SiApplemusic, { className: "h-3 w-3" }),
    color: "bg-pink-500/20 text-pink-400 border-pink-500/30"
  },
  "Central Cee": {
    label: "Verified Artist",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(SiSpotify, { className: "h-3 w-3" }),
    color: "bg-green-500/20 text-green-400 border-green-500/30"
  }
};
const FAMOUS_CURATORS = /* @__PURE__ */ new Set([
  "Michkamiomo",
  "bornhzdert",
  "wavekingz",
  "synthiomo"
]);
function CreatorBadge({ displayName }) {
  const info = FAMOUS_ARTISTS[displayName];
  if (info) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Badge,
      {
        variant: "outline",
        className: `inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 ${info.color}`,
        children: [
          info.icon,
          info.label
        ]
      }
    );
  }
  if (FAMOUS_CURATORS.has(displayName)) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Badge,
      {
        variant: "outline",
        className: "inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 bg-primary/10 text-primary border-primary/30",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-2.5 w-2.5" }),
          "Top Curator"
        ]
      }
    );
  }
  return null;
}
function CardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-card border border-border overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-[4/3] w-full" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 flex flex-col gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-1/2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-16" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-16" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-16" })
      ] })
    ] })
  ] });
}
function FeedSkeletons() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4", children: ["a", "b", "c", "d", "e", "f"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(CardSkeleton, {}, k)) });
}
function HeroSection({ onLogin }) {
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.section,
    {
      initial: { opacity: 0, y: 32 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.5 },
      className: "relative overflow-hidden rounded-2xl bg-card border border-border p-8 md:p-12",
      "data-ocid": "hero-section",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute -top-16 -right-16 h-64 w-64 rounded-full bg-primary/10 blur-3xl" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute -bottom-16 -left-8 h-48 w-48 rounded-full bg-accent/10 blur-3xl" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex flex-col md:flex-row items-center gap-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 text-center md:text-left", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "outline",
                className: "mb-4 inline-flex items-center gap-1.5 border-primary/30 text-primary bg-primary/5",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-3 w-3" }),
                  "Music discovery, reimagined"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-3xl md:text-4xl text-foreground leading-tight mb-3", children: "Your social playlist hub" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-base max-w-md mb-6", children: "Follow your favourite curators, discover trending playlists, and share your taste with the world — like Instagram for music." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3 justify-center md:justify-start", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "lg",
                  onClick: onLogin,
                  className: "gap-2",
                  "data-ocid": "hero-login-btn",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "h-4 w-4" }),
                    "Sign in with Internet Identity"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "lg",
                  variant: "outline",
                  onClick: () => navigate({ to: "/trending" }),
                  className: "gap-2",
                  "data-ocid": "hero-trending-btn",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-4 w-4" }),
                    "Browse trending"
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden md:grid grid-cols-2 gap-2 w-56 shrink-0 opacity-80 pointer-events-none select-none", children: MOCK_FEED.slice(0, 4).map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "rounded-lg bg-muted overflow-hidden aspect-square",
              children: p.coverUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: p.coverUrl,
                  alt: p.title,
                  className: "w-full h-full object-cover"
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Music2, { className: "h-6 w-6 text-muted-foreground" }) })
            },
            p.id
          )) })
        ] })
      ]
    }
  );
}
function useDebounce(value, delay) {
  const [debounced, setDebounced] = reactExports.useState(value);
  reactExports.useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}
const PAGE_SIZE = 6;
function Home() {
  const { isAuthenticated, isInitializing, login } = useAuth();
  const navigate = useNavigate();
  const [searchInput, setSearchInput] = reactExports.useState("");
  const debouncedQuery = useDebounce(searchInput, 350);
  const [visibleCount, setVisibleCount] = reactExports.useState(PAGE_SIZE);
  const { data: feedData, isLoading: feedLoading } = useHomeFeed();
  const { data: trendingData, isLoading: trendingLoading } = useTrending();
  const { data: searchData, isLoading: searchLoading } = useSearchPlaylists(debouncedQuery);
  const { mutate: likePlaylist } = useLikePlaylist();
  const { mutate: savePlaylist } = useSavePlaylist();
  const isSearchActive = debouncedQuery.trim().length > 0;
  const allPlaylists = reactExports.useMemo(() => {
    if (isSearchActive) return searchData ?? [];
    if (isAuthenticated && feedData && feedData.length > 0) return feedData;
    return trendingData ?? [];
  }, [isSearchActive, searchData, isAuthenticated, feedData, trendingData]);
  const visiblePlaylists = reactExports.useMemo(
    () => allPlaylists.slice(0, visibleCount),
    [allPlaylists, visibleCount]
  );
  const hasMore = visibleCount < allPlaylists.length;
  const isLoading = isSearchActive ? searchLoading : feedLoading || trendingLoading;
  const prevQueryRef = reactExports.useRef(debouncedQuery);
  reactExports.useEffect(() => {
    if (prevQueryRef.current !== debouncedQuery) {
      setVisibleCount(PAGE_SIZE);
      prevQueryRef.current = debouncedQuery;
    }
  }, [debouncedQuery]);
  const handleLike = reactExports.useCallback(
    (id, liked) => likePlaylist({ id, liked }),
    [likePlaylist]
  );
  const handleSave = reactExports.useCallback(
    (id, saved) => savePlaylist({ id, saved }),
    [savePlaylist]
  );
  const sectionTitle = isSearchActive ? `Results for "${debouncedQuery}"` : isAuthenticated ? "For You" : "Trending Now";
  const sectionIcon = isSearchActive ? /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "h-5 w-5 text-primary" }) : isAuthenticated ? /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-5 w-5 text-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-5 w-5 text-primary" });
  if (isInitializing) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-6 p-4 lg:p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full max-w-xl rounded-xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FeedSkeletons, {})
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-6 p-4 lg:p-6", "data-ocid": "home-page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full max-w-xl", "data-ocid": "search-bar", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          value: searchInput,
          onChange: (e) => setSearchInput(e.target.value),
          placeholder: "Search playlists, artists, curators…",
          className: "pl-9 bg-card border-border focus:border-primary/50",
          "data-ocid": "search-input",
          "aria-label": "Search playlists"
        }
      ),
      searchInput && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors text-xs",
          onClick: () => setSearchInput(""),
          "aria-label": "Clear search",
          children: "✕"
        }
      )
    ] }),
    !isAuthenticated && !isSearchActive && /* @__PURE__ */ jsxRuntimeExports.jsx(HeroSection, { onLogin: login }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center justify-between",
        "data-ocid": "feed-header",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            sectionIcon,
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-xl text-foreground", children: sectionTitle }),
            !isSearchActive && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs font-mono", children: allPlaylists.length })
          ] }),
          !isAuthenticated && !isSearchActive && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "text-xs text-muted-foreground hover:text-primary transition-colors underline underline-offset-2",
              onClick: () => navigate({ to: "/trending" }),
              "data-ocid": "view-all-trending-link",
              children: "View all trending →"
            }
          ),
          isAuthenticated && !isSearchActive && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Updated just now" })
        ]
      }
    ),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(FeedSkeletons, {}) : visiblePlaylists.length === 0 ? isSearchActive ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        icon: Search,
        title: "No results found",
        description: `No playlists matched "${debouncedQuery}". Try a different keyword.`,
        className: "py-20"
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        icon: Music2,
        title: "Your feed is empty",
        description: "Follow creators to fill your feed. Or browse trending playlists to discover new music.",
        action: {
          label: "Explore trending",
          onClick: () => navigate({ to: "/trending" })
        },
        className: "py-20"
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4",
          "data-ocid": "feed-grid",
          children: visiblePlaylists.map((playlist, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.3, delay: Math.min(i, 5) * 0.07 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  CreatorBadgeOverlay,
                  {
                    displayName: playlist.creator.displayName
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  PlaylistCard,
                  {
                    playlist,
                    onLike: handleLike,
                    onSave: handleSave
                  }
                )
              ] })
            },
            playlist.id
          ))
        }
      ),
      hasMore && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex justify-center pt-2",
          "data-ocid": "load-more-section",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "lg",
              onClick: () => setVisibleCount((c) => c + PAGE_SIZE),
              className: "gap-2 min-w-[180px]",
              "data-ocid": "load-more-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Music2, { className: "h-4 w-4" }),
                "Load more playlists"
              ]
            }
          )
        }
      ),
      !hasMore && allPlaylists.length > PAGE_SIZE && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.p,
        {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          className: "text-center text-xs text-muted-foreground py-4",
          children: [
            "You've seen all ",
            allPlaylists.length,
            " playlists"
          ]
        }
      )
    ] })
  ] });
}
function CreatorBadgeOverlay({ displayName }) {
  const info = FAMOUS_ARTISTS[displayName];
  const isCurator = FAMOUS_CURATORS.has(displayName);
  if (!info && !isCurator) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-2 right-2 z-10 pointer-events-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CreatorBadge, { displayName }) });
}
export {
  Home as default
};
