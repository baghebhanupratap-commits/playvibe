import { c as createLucideIcon, a as useNavigate, u as useAuth, p as useSavedPlaylists, f as useLikePlaylist, g as useSavePlaylist, r as reactExports, M as MOCK_FEED, j as jsxRuntimeExports, m as motion, k as Bookmark, i as cn, o as LoadingSpinner, F as Flame, q as LogIn, B as Button } from "./index-2pAvMwX6.js";
import { B as Badge } from "./badge-4ux1jIIk.js";
import { E as EmptyState } from "./EmptyState-BxgWGVaC.js";
import { P as PlaylistCard } from "./PlaylistCard-e9hrgwUp.js";
import { T as TrendingUp } from "./trending-up-CgFYo3Ob.js";
import { M as Music2 } from "./music-2-Djz9AsCg.js";
import "./EngagementBar-CW6ArxM1.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m3 16 4 4 4-4", key: "1co6wj" }],
  ["path", { d: "M7 20V4", key: "1yoxec" }],
  ["path", { d: "m21 8-4-4-4 4", key: "1c9v7m" }],
  ["path", { d: "M17 4v16", key: "7dpous" }]
];
const ArrowDownUp = createLucideIcon("arrow-down-up", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z", key: "169p4p" }],
  ["path", { d: "m14.5 7.5-5 5", key: "3lb6iw" }],
  ["path", { d: "m9.5 7.5 5 5", key: "ko136h" }]
];
const BookmarkX = createLucideIcon("bookmark-x", __iconNode);
const MOCK_SAVED = [
  { ...MOCK_FEED[2], isSaved: true, savedAt: Date.now() - 1e3 * 60 * 60 * 2 },
  { ...MOCK_FEED[5], isSaved: true, savedAt: Date.now() - 1e3 * 60 * 60 * 24 },
  { ...MOCK_FEED[0], isSaved: true, savedAt: Date.now() - 1e3 * 60 * 60 * 48 },
  { ...MOCK_FEED[1], isSaved: true, savedAt: Date.now() - 1e3 * 60 * 60 * 72 },
  { ...MOCK_FEED[4], isSaved: true, savedAt: Date.now() - 1e3 * 60 * 60 * 96 }
];
function LoginPrompt({ onLogin }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 24 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.4 },
      className: "flex flex-col items-center justify-center gap-6 py-20 px-6",
      "data-ocid": "saved-login-prompt",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 ring-1 ring-primary/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bookmark, { className: "h-9 w-9 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-card border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "h-3.5 w-3.5 text-muted-foreground" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-2 max-w-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground", children: "Your saved playlists live here" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: "Sign in to bookmark playlists, revisit your favorites, and build your personal music library." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "lg",
              className: "gap-2",
              onClick: onLogin,
              "data-ocid": "saved-login-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "h-4 w-4" }),
                "Sign in with Internet Identity"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              size: "lg",
              onClick: () => window.history.back(),
              children: "Go back"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 w-full max-w-lg", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-center text-muted-foreground mb-3", children: "Popular saves right now" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2 opacity-50 blur-[1.5px] pointer-events-none select-none", children: MOCK_FEED.slice(0, 3).map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "aspect-square rounded-lg overflow-hidden bg-muted",
              children: p.coverUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: p.coverUrl,
                  alt: "",
                  className: "h-full w-full object-cover"
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full w-full flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Music2, { className: "h-6 w-6 text-muted-foreground" }) })
            },
            p.id
          )) })
        ] })
      ]
    }
  );
}
function SavedCard({ playlist, onLike, onUnsave, index }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, scale: 0.95 },
      transition: { duration: 0.3, delay: index * 0.07 },
      className: "relative group",
      "data-ocid": "saved-playlist-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          PlaylistCard,
          {
            playlist,
            onLike,
            onSave: (id) => onUnsave(id)
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => onUnsave(playlist.id),
            "aria-label": `Unsave ${playlist.title}`,
            className: cn(
              "absolute top-2 right-2 z-10",
              "flex items-center gap-1.5 rounded-full px-2.5 py-1",
              "bg-black/70 backdrop-blur-sm text-xs font-medium text-foreground",
              "border border-white/10 hover:bg-destructive hover:border-destructive/60 hover:text-destructive-foreground",
              "opacity-0 group-hover:opacity-100 transition-all duration-200",
              "focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            ),
            "data-ocid": "unsave-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(BookmarkX, { className: "h-3.5 w-3.5" }),
              "Unsave"
            ]
          }
        )
      ]
    },
    playlist.id
  );
}
function Saved() {
  const navigate = useNavigate();
  const { isAuthenticated, login } = useAuth();
  const { data: serverPlaylists, isLoading } = useSavedPlaylists();
  const { mutate: likePlaylist } = useLikePlaylist();
  const { mutate: savePlaylist } = useSavePlaylist();
  const [sortBy, setSortBy] = reactExports.useState("date");
  const [unsavedIds, setUnsavedIds] = reactExports.useState(/* @__PURE__ */ new Set());
  const rawPlaylists = reactExports.useMemo(() => {
    const base = serverPlaylists && serverPlaylists.length > 0 ? serverPlaylists : MOCK_SAVED;
    return base.filter((p) => !unsavedIds.has(p.id));
  }, [serverPlaylists, unsavedIds]);
  const sorted = reactExports.useMemo(() => {
    if (sortBy === "popular") {
      return [...rawPlaylists].sort((a, b) => b.likeCount - a.likeCount);
    }
    return rawPlaylists;
  }, [rawPlaylists, sortBy]);
  function handleUnsave(id) {
    setUnsavedIds((prev) => /* @__PURE__ */ new Set([...prev, id]));
    savePlaylist({ id, saved: false });
  }
  function handleLike(id, liked) {
    likePlaylist({ id, liked });
  }
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl mx-auto", "data-ocid": "saved-page", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoginPrompt, { onLogin: login }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col gap-6 p-4 lg:p-6 max-w-7xl mx-auto",
      "data-ocid": "saved-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: -10 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.3 },
            className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bookmark, { className: "h-5 w-5 text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-xl text-foreground leading-tight", children: "Saved Playlists" }),
                  !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: sorted.length }),
                    " ",
                    "saved ",
                    sorted.length === 1 ? "playlist" : "playlists"
                  ] })
                ] }),
                !isLoading && sorted.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "secondary",
                    className: "ml-1 font-semibold tabular-nums",
                    "data-ocid": "saved-count-badge",
                    children: sorted.length
                  }
                )
              ] }),
              sorted.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center gap-1 rounded-lg border border-border bg-muted/40 p-1",
                  "aria-label": "Sort playlists",
                  "data-ocid": "saved-sort-toggle",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDownUp, { className: "h-3.5 w-3.5 text-muted-foreground ml-1.5 shrink-0" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => setSortBy("date"),
                        className: cn(
                          "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                          sortBy === "date" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                        ),
                        "data-ocid": "sort-date-btn",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Bookmark, { className: "h-3 w-3" }),
                          "Date Saved"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => setSortBy("popular"),
                        className: cn(
                          "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                          sortBy === "popular" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                        ),
                        "data-ocid": "sort-popular-btn",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-3 w-3" }),
                          "Most Popular"
                        ]
                      }
                    )
                  ]
                }
              )
            ]
          }
        ),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-[40vh] items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "lg", label: "Loading saved playlists..." }) }) : sorted.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.35 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                EmptyState,
                {
                  icon: Bookmark,
                  title: "Nothing saved yet",
                  description: "Discover playlists you love and hit the bookmark icon to save them here for instant access.",
                  action: {
                    label: "Explore Trending",
                    onClick: () => navigate({ to: "/trending" })
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 rounded-xl border border-border bg-card p-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "h-4 w-4 text-accent" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground", children: "Trending now" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3", children: MOCK_FEED.slice(0, 3).map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => navigate({ to: `/playlist/${p.id}` }),
                    className: "flex items-center gap-2.5 rounded-lg p-2 hover:bg-muted/60 transition-colors text-left",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-10 w-10 shrink-0 rounded-md overflow-hidden bg-muted", children: p.coverUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "img",
                        {
                          src: p.coverUrl,
                          alt: p.title,
                          className: "h-full w-full object-cover"
                        }
                      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full w-full flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Music2, { className: "h-4 w-4 text-muted-foreground" }) }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground truncate", children: p.title }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground truncate", children: [
                          p.likeCount.toLocaleString(),
                          " likes"
                        ] })
                      ] })
                    ]
                  },
                  p.id
                )) })
              ] })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4",
            "data-ocid": "saved-playlists-grid",
            children: sorted.map((playlist, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              SavedCard,
              {
                playlist,
                onLike: handleLike,
                onUnsave: handleUnsave,
                index: i
              },
              playlist.id
            ))
          }
        )
      ]
    }
  );
}
export {
  Saved as default
};
