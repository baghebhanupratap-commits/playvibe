import { c as createLucideIcon, r as reactExports, d as useTrending, f as useLikePlaylist, g as useSavePlaylist, j as jsxRuntimeExports, F as Flame, i as cn, A as AnimatePresence, B as Button, S as Skeleton, a as useNavigate, m as motion, H as Heart, k as Bookmark, l as UserAvatar } from "./index-2pAvMwX6.js";
import { E as EmptyState } from "./EmptyState-BxgWGVaC.js";
import { E as Eye, a as EngagementBar } from "./EngagementBar-CW6ArxM1.js";
import { C as ChevronDown } from "./chevron-down-OjsIDtwH.js";
import { M as Music2 } from "./music-2-Djz9AsCg.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6", key: "17hqa7" }],
  ["path", { d: "M18 9h1.5a2.5 2.5 0 0 0 0-5H18", key: "lmptdp" }],
  ["path", { d: "M4 22h16", key: "57wxv0" }],
  ["path", { d: "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22", key: "1nw9bq" }],
  ["path", { d: "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22", key: "1np0yb" }],
  ["path", { d: "M18 2H6v7a6 6 0 0 0 12 0V2Z", key: "u46fv3" }]
];
const Trophy = createLucideIcon("trophy", __iconNode);
const TIME_FILTERS = [
  { key: "today", label: "Today" },
  { key: "week", label: "This Week" },
  { key: "all", label: "All Time" }
];
const PAGE_SIZE = 6;
function formatCount(n) {
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(1)}K`;
  return String(n);
}
function getRankBadge(rank) {
  if (rank === 1)
    return {
      label: "#1",
      className: "bg-amber-500/20 text-amber-400 border-amber-500/40 shadow-[0_0_12px_rgba(245,158,11,0.3)]"
    };
  if (rank === 2)
    return {
      label: "#2",
      className: "bg-slate-400/20 text-slate-300 border-slate-400/40"
    };
  if (rank === 3)
    return {
      label: "#3",
      className: "bg-orange-700/20 text-orange-400 border-orange-700/40"
    };
  return null;
}
function TrendingCard({
  playlist,
  rank,
  onLike,
  onSave,
  delay = 0
}) {
  const navigate = useNavigate();
  const badge = getRankBadge(rank);
  const isTopThree = rank <= 3;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.article,
    {
      initial: { opacity: 0, y: 24 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.35, delay },
      className: cn(
        "group relative flex flex-col rounded-xl bg-card border overflow-hidden transition-smooth",
        isTopThree ? "border-primary/30 hover:border-primary/60 hover:shadow-elevated" : "border-border hover:border-primary/30 hover:shadow-elevated"
      ),
      "data-ocid": "trending-card",
      children: [
        isTopThree && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent opacity-80 z-10" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "relative w-full overflow-hidden aspect-[16/9]",
            onClick: () => navigate({ to: `/playlist/${playlist.id}` }),
            "aria-label": `View playlist: ${playlist.title}`,
            children: [
              playlist.coverUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: playlist.coverUrl,
                  alt: playlist.title,
                  className: "w-full h-full object-cover transition-transform duration-500 group-hover:scale-105",
                  loading: "lazy"
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Music2, { className: "h-10 w-10 text-muted-foreground" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" }),
              badge && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: cn(
                    "absolute top-3 left-3 px-2.5 py-1 rounded-md text-sm font-bold border font-display tracking-wide",
                    badge.className
                  ),
                  children: badge.label
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-2 right-2 bg-black/60 backdrop-blur-sm rounded-md px-2 py-0.5 text-xs text-foreground font-medium", children: [
                playlist.songCount,
                " songs"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: "text-left w-full",
              onClick: () => navigate({ to: `/playlist/${playlist.id}` }),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-card-foreground truncate group-hover:text-primary transition-colors text-base leading-tight", children: playlist.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-1 mt-0.5", children: playlist.description })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-2 py-2.5 border-y border-border/60", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex flex-col items-center gap-0.5",
                "data-ocid": "trending-stat-likes",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Heart,
                      {
                        className: cn(
                          "h-3.5 w-3.5",
                          playlist.isLiked ? "fill-primary text-primary" : "text-muted-foreground"
                        )
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base font-bold font-display text-card-foreground", children: formatCount(playlist.likeCount) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground uppercase tracking-wide", children: "Likes" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex flex-col items-center gap-0.5 border-x border-border/60",
                "data-ocid": "trending-stat-saves",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Bookmark,
                      {
                        className: cn(
                          "h-3.5 w-3.5",
                          playlist.isSaved ? "fill-primary text-primary" : "text-muted-foreground"
                        )
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base font-bold font-display text-card-foreground", children: formatCount(playlist.saveCount) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground uppercase tracking-wide", children: "Saves" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex flex-col items-center gap-0.5",
                "data-ocid": "trending-stat-views",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "h-3.5 w-3.5 text-muted-foreground" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base font-bold font-display text-card-foreground", children: formatCount(playlist.viewCount) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground uppercase tracking-wide", children: "Views" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: "flex items-center gap-1.5 min-w-0",
                onClick: () => navigate({ to: `/profile/${playlist.creator.id}` }),
                "aria-label": `View ${playlist.creator.displayName}'s profile`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    UserAvatar,
                    {
                      displayName: playlist.creator.displayName,
                      avatarUrl: playlist.creator.avatarUrl,
                      size: "xs"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground hover:text-primary transition-colors truncate max-w-[120px]", children: playlist.creator.displayName })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              EngagementBar,
              {
                playlistId: playlist.id,
                likeCount: playlist.likeCount,
                saveCount: playlist.saveCount,
                viewCount: playlist.viewCount,
                isLiked: playlist.isLiked,
                isSaved: playlist.isSaved,
                onLike,
                onSave,
                compact: true
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function TrendingCardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-card border border-border overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-[16/9] w-full" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 flex flex-col gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-full" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2 py-2 border-y border-border/60", children: [0, 1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-12" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-2.5 w-8" })
      ] }, i)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-6 rounded-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-20" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-20" })
      ] })
    ] })
  ] });
}
const SKELETON_KEYS = ["sk-a", "sk-b", "sk-c", "sk-d", "sk-e", "sk-f"];
function TrendingPage() {
  const [timeFilter, setTimeFilter] = reactExports.useState("all");
  const [visibleCount, setVisibleCount] = reactExports.useState(PAGE_SIZE);
  const { data: allPlaylists = [], isLoading } = useTrending(0, 100);
  const likeMutation = useLikePlaylist();
  const saveMutation = useSavePlaylist();
  const filtered = reactExports.useMemo(() => {
    if (timeFilter === "today") {
      return [...allPlaylists].sort((a, b) => b.likeCount - a.likeCount).slice(0, Math.ceil(allPlaylists.length * 0.6));
    }
    if (timeFilter === "week") {
      return [...allPlaylists].sort((a, b) => b.saveCount - a.saveCount);
    }
    return [...allPlaylists].sort((a, b) => b.viewCount - a.viewCount);
  }, [allPlaylists, timeFilter]);
  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;
  function handleLike(id, liked) {
    likeMutation.mutate({ id, liked });
  }
  function handleSave(id, saved) {
    saveMutation.mutate({ id, saved });
  }
  function handleLoadMore() {
    setVisibleCount((c) => c + PAGE_SIZE);
  }
  function handleFilterChange(f) {
    setTimeFilter(f);
    setVisibleCount(PAGE_SIZE);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col gap-6 py-6 px-4 max-w-6xl mx-auto w-full",
      "data-ocid": "trending-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center w-11 h-11 rounded-xl bg-accent/20 border border-accent/30 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "h-5 w-5 text-accent" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Trending" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Most popular playlists globally" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex items-center gap-1 bg-muted/60 border border-border rounded-lg p-1 self-start sm:self-auto shrink-0",
              role: "tablist",
              "aria-label": "Time period filter",
              "data-ocid": "trending-filter-tabs",
              children: TIME_FILTERS.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  role: "tab",
                  "aria-selected": timeFilter === f.key,
                  onClick: () => handleFilterChange(f.key),
                  className: cn(
                    "px-3 py-1.5 rounded-md text-sm font-medium transition-smooth whitespace-nowrap",
                    timeFilter === f.key ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  ),
                  "data-ocid": `trending-filter-${f.key}`,
                  children: f.label
                },
                f.key
              ))
            }
          )
        ] }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: SKELETON_KEYS.map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingCardSkeleton, {}, k)) }) : visible.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          EmptyState,
          {
            icon: Flame,
            title: "No trending playlists",
            description: "Nothing trending yet for this time period. Check back soon!"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          visible.length >= 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden md:grid grid-cols-3 gap-4", children: visible.slice(0, 3).map((playlist, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              TrendingCard,
              {
                playlist,
                rank: i + 1,
                onLike: handleLike,
                onSave: handleSave,
                delay: i * 0.07
              },
              `top-${playlist.id}`
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden md:flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px flex-1 bg-border" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-[11px] text-muted-foreground font-semibold uppercase tracking-widest", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "h-3.5 w-3.5" }),
                "Rising Charts"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px flex-1 bg-border" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4 md:hidden", children: visible.map((playlist, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            TrendingCard,
            {
              playlist,
              rank: i + 1,
              onLike: handleLike,
              onSave: handleSave,
              delay: Math.min(i, 5) * 0.06
            },
            playlist.id
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: visible.slice(3).map((playlist, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            TrendingCard,
            {
              playlist,
              rank: i + 4,
              onLike: handleLike,
              onSave: handleSave,
              delay: Math.min(i, 4) * 0.06
            },
            playlist.id
          )) }) })
        ] }),
        !isLoading && visible.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-4 pt-2 pb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "p",
            {
              className: "text-sm text-muted-foreground",
              "data-ocid": "trending-count",
              children: [
                "Showing",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: visible.length }),
                " ",
                "of",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: filtered.length }),
                " ",
                "trending playlists"
              ]
            }
          ),
          hasMore && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "lg",
              onClick: handleLoadMore,
              className: "gap-2 min-w-[180px]",
              "data-ocid": "trending-load-more",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-4 w-4" }),
                "Load more"
              ]
            }
          )
        ] })
      ]
    }
  );
}
export {
  TrendingPage as default
};
