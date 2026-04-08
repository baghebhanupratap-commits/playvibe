import { c as createLucideIcon, s as useParams, a as useNavigate, t as usePlaylist, v as usePlaylistSongs, d as useTrending, f as useLikePlaylist, g as useSavePlaylist, w as useFollowUser, r as reactExports, j as jsxRuntimeExports, B as Button, m as motion, l as UserAvatar, U as UserPlus, x as Separator, S as Skeleton, y as ue, i as cn, z as useGetCollaborators, C as useEnableCollaboration, D as useRemoveCollaborator, I as Input } from "./index-2pAvMwX6.js";
import { B as Badge } from "./badge-4ux1jIIk.js";
import { a as EngagementBar } from "./EngagementBar-CW6ArxM1.js";
import { P as PlaylistCard } from "./PlaylistCard-e9hrgwUp.js";
import { A as ArrowLeft, C as Clock, U as Users, S as SongSearchPicker } from "./SongSearchPicker-hhLR_0vi.js";
import { M as Music2 } from "./music-2-Djz9AsCg.js";
import { P as Pen } from "./pen-DZHkM-ZW.js";
import "./index-OzSXE2W2.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
];
const Copy = createLucideIcon("copy", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
];
const Trash2 = createLucideIcon("trash-2", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m16 11 2 2 4-4", key: "9rsbq5" }],
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const UserCheck = createLucideIcon("user-check", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["line", { x1: "22", x2: "16", y1: "11", y2: "11", key: "1shjgl" }]
];
const UserMinus = createLucideIcon("user-minus", __iconNode);
function formatDuration(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}
function formatCount(n) {
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(1)}K`;
  return n.toString();
}
function DetailSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-0", "data-ocid": "playlist-detail-skeleton", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-full rounded-none", style: { height: 320 } }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-6 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-64" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full max-w-lg" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-72" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 items-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-12 rounded-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-20" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-24 rounded-full ml-2" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: ["ba", "bb", "bc"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-20" }, k)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
      ["sa", "sb", "sc", "sd", "se"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 py-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-10 rounded" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-48" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-32" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-10" })
      ] }, k))
    ] })
  ] });
}
function TrackRow({ song, index }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, x: -10 },
      animate: { opacity: 1, x: 0 },
      transition: { delay: index * 0.04, duration: 0.25 },
      className: cn(
        "group flex items-center gap-4 px-2 py-2.5 rounded-lg",
        "hover:bg-card/60 transition-smooth cursor-default"
      ),
      "data-ocid": "track-row",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5 text-center text-sm text-muted-foreground font-mono group-hover:text-primary transition-colors shrink-0", children: index + 1 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-10 w-10 rounded shrink-0 overflow-hidden bg-muted flex items-center justify-center", children: song.coverUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: song.coverUrl,
            alt: song.title,
            className: "h-full w-full object-cover",
            loading: "lazy"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Music2, { className: "h-4 w-4 text-muted-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate leading-tight", children: song.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: song.artist })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "hidden md:block text-xs text-muted-foreground truncate max-w-[160px]", children: song.album }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-mono shrink-0", children: formatDuration(song.duration) })
      ]
    }
  );
}
function CollaboratorsSection({
  playlistId,
  initialCollabEnabled
}) {
  const { data: collaborators = [] } = useGetCollaborators(playlistId);
  const enableCollab = useEnableCollaboration();
  const removeCollab = useRemoveCollaborator();
  const [collabEnabled, setCollabEnabled] = reactExports.useState(initialCollabEnabled);
  const [inviteCode, setInviteCode] = reactExports.useState(
    initialCollabEnabled ? "inv_p1abc123" : null
  );
  function handleToggle() {
    const next = !collabEnabled;
    enableCollab.mutate(
      { playlistId, enable: next },
      {
        onSuccess: (result) => {
          setCollabEnabled(next);
          if (next && (result == null ? void 0 : result.ok)) setInviteCode(result.ok);
          else if (!next) setInviteCode(null);
          ue.success(
            next ? "Collaboration enabled" : "Collaboration disabled"
          );
        }
      }
    );
  }
  function handleCopyInvite() {
    if (!inviteCode) return;
    const url = `${window.location.origin}/accept-invite/${inviteCode}`;
    navigator.clipboard.writeText(url).then(() => {
      ue.success("Invite link copied!", {
        description: "Share it with collaborators"
      });
    });
  }
  function handleRemove(userId) {
    removeCollab.mutate(
      { playlistId, userId },
      {
        onSuccess: () => ue.success("Collaborator removed"),
        onError: () => ue.error("Could not remove collaborator")
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-muted/20 border border-border rounded-2xl p-5 space-y-4",
      "data-ocid": "collaborators-section",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-4 w-4 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-sm font-semibold text-foreground", children: "Collaboration" }),
            collabEnabled && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: "Active" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: handleToggle,
              disabled: enableCollab.isPending,
              className: cn(
                "flex h-6 w-11 items-center rounded-full px-0.5 transition-colors",
                collabEnabled ? "bg-primary" : "bg-muted-foreground/30"
              ),
              "aria-label": collabEnabled ? "Disable collaboration" : "Enable collaboration",
              "data-ocid": "collab-toggle",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: cn(
                    "h-5 w-5 rounded-full shadow-sm transition-transform bg-background",
                    collabEnabled ? "translate-x-5" : "translate-x-0"
                  )
                }
              )
            }
          )
        ] }),
        collabEnabled && inviteCode && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Invite link" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                readOnly: true,
                value: `${window.location.origin}/accept-invite/${inviteCode}`,
                className: "h-8 text-xs bg-muted/60 font-mono",
                "data-ocid": "invite-link-input"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                size: "sm",
                variant: "outline",
                className: "h-8 shrink-0 gap-1.5 text-xs",
                onClick: handleCopyInvite,
                "data-ocid": "copy-invite-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "h-3.5 w-3.5" }),
                  "Copy"
                ]
              }
            )
          ] })
        ] }),
        collaborators.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            collaborators.length,
            " collaborator",
            collaborators.length !== 1 ? "s" : ""
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: collaborators.map((collab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center justify-between gap-3",
              "data-ocid": `collaborator-row-${collab.id}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    UserAvatar,
                    {
                      displayName: collab.displayName,
                      avatarUrl: collab.avatarUrl,
                      size: "sm"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground truncate", children: collab.displayName })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    variant: "ghost",
                    size: "icon",
                    className: "h-7 w-7 shrink-0 text-muted-foreground hover:text-destructive hover:bg-destructive/10",
                    onClick: () => handleRemove(collab.id),
                    "aria-label": `Remove ${collab.displayName}`,
                    "data-ocid": `remove-collab-${collab.id}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(UserMinus, { className: "h-3.5 w-3.5" })
                  }
                )
              ]
            },
            collab.id
          )) })
        ] })
      ]
    }
  );
}
function PlaylistDetail() {
  const { id } = useParams({ from: "/playlist/$id" });
  const navigate = useNavigate();
  const { data: playlist, isLoading } = usePlaylist(id);
  const { data: songs = [], isLoading: songsLoading } = usePlaylistSongs(id);
  const { data: trending = [] } = useTrending(0, 10);
  const likeMutation = useLikePlaylist();
  const saveMutation = useSavePlaylist();
  const followMutation = useFollowUser();
  const [liked, setLiked] = reactExports.useState(false);
  const [saved, setSaved] = reactExports.useState(false);
  const [followed, setFollowed] = reactExports.useState(false);
  const [addedSongs, setAddedSongs] = reactExports.useState([]);
  reactExports.useEffect(() => {
    if (playlist) {
      setLiked(playlist.isLiked);
      setSaved(playlist.isSaved);
    }
  }, [playlist]);
  const handleLike = (pid, newLiked) => {
    setLiked(newLiked);
    likeMutation.mutate({ id: pid, liked: newLiked });
  };
  const handleSave = (pid, newSaved) => {
    setSaved(newSaved);
    saveMutation.mutate({ id: pid, saved: newSaved });
    ue.success(newSaved ? "Saved to your library" : "Removed from library");
  };
  const handleFollow = () => {
    if (!playlist) return;
    const next = !followed;
    setFollowed(next);
    followMutation.mutate({ targetId: playlist.creator.id, follow: next });
    ue.success(
      next ? `Following ${playlist.creator.displayName}` : `Unfollowed ${playlist.creator.displayName}`
    );
  };
  const handleDelete = () => {
    ue.success("Playlist deleted");
    navigate({ to: "/" });
  };
  function handleAddSong(result) {
    const isDupe = [...songs, ...addedSongs].some(
      (s) => "title" in s ? s.title.toLowerCase() === result.title.toLowerCase() && ("artist" in s ? s.artist.toLowerCase() === result.artist.toLowerCase() : false) : false
    );
    if (isDupe) {
      ue.warning(`"${result.title}" is already in this playlist`);
      return;
    }
    setAddedSongs((prev) => [...prev, result]);
    ue.success(`Added "${result.title}" to playlist`);
  }
  const isOwner = (playlist == null ? void 0 : playlist.id) === "p1";
  const isCollaborator = (playlist == null ? void 0 : playlist.id) === "p6";
  const canEdit = isOwner || isCollaborator;
  const existingForSearch = [
    ...songs.map((s) => ({ title: s.title, artist: s.artist })),
    ...addedSongs.map((s) => ({ title: s.title, artist: s.artist }))
  ];
  const related = trending.filter((p) => p.id !== id).slice(0, 4);
  const totalSeconds = songs.reduce((acc, s) => acc + s.duration, 0);
  const totalMin = Math.floor(totalSeconds / 60);
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(DetailSkeleton, {});
  if (!playlist) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center gap-4 py-24 text-center px-6",
        "data-ocid": "playlist-not-found",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Music2, { className: "h-14 w-14 text-muted-foreground/40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold text-foreground", children: "Playlist not found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-xs", children: "This playlist may have been removed or made private." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: () => navigate({ to: "/" }), variant: "outline", children: "Back to Home" })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", "data-ocid": "playlist-detail", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full overflow-hidden", style: { height: 320 }, children: [
      playlist.coverUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: playlist.coverUrl,
          alt: playlist.title,
          className: "w-full h-full object-cover"
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Music2, { className: "h-24 w-24 text-muted-foreground/30" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background via-background/55 to-transparent" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => navigate({ to: "/" }),
          className: "absolute top-4 left-4 flex items-center gap-2 bg-background/70 backdrop-blur-sm border border-border rounded-full px-3 py-1.5 text-sm text-foreground hover:bg-card transition-smooth",
          "aria-label": "Go back",
          "data-ocid": "back-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
            "Back"
          ]
        }
      ),
      isOwner && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-4 right-4 flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            variant: "secondary",
            className: "gap-1.5 backdrop-blur-sm bg-background/70 border border-border hover:bg-card",
            onClick: () => navigate({ to: "/create" }),
            "data-ocid": "edit-playlist-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "h-3.5 w-3.5" }),
              "Edit"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            variant: "destructive",
            className: "gap-1.5",
            onClick: handleDelete,
            "data-ocid": "delete-playlist-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" }),
              "Delete"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-0 right-0 px-6 pb-5 pointer-events-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.h1,
        {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4 },
          className: "font-display text-2xl md:text-4xl font-bold text-foreground leading-tight drop-shadow-sm",
          children: playlist.title
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background px-6 py-5 flex flex-col gap-4", children: [
      playlist.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-2xl leading-relaxed", children: playlist.description }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-4 text-xs text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Music2, { className: "h-3.5 w-3.5" }),
          playlist.songCount,
          " songs"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3.5 w-3.5" }),
          totalMin,
          " min"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          formatCount(playlist.viewCount),
          " plays"
        ] }),
        playlist.collaborationEnabled && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "gap-1 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-3 w-3" }),
          "Collaborative"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "flex items-center gap-3 group",
            onClick: () => navigate({ to: `/profile/${playlist.creator.id}` }),
            "aria-label": `View ${playlist.creator.displayName}'s profile`,
            "data-ocid": "creator-link",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                UserAvatar,
                {
                  displayName: playlist.creator.displayName,
                  avatarUrl: playlist.creator.avatarUrl,
                  size: "lg"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-left", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground group-hover:text-primary transition-colors leading-tight", children: playlist.creator.displayName }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  formatCount(playlist.creator.followerCount),
                  " followers"
                ] })
              ] })
            ]
          }
        ),
        !isOwner && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            size: "sm",
            variant: followed ? "secondary" : "default",
            className: "rounded-full gap-1.5 ml-1",
            onClick: handleFollow,
            "data-ocid": "follow-btn",
            children: followed ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(UserCheck, { className: "h-3.5 w-3.5" }),
              "Following"
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "h-3.5 w-3.5" }),
              "Follow"
            ] })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        EngagementBar,
        {
          playlistId: playlist.id,
          likeCount: liked ? playlist.likeCount + 1 : playlist.likeCount,
          saveCount: saved ? playlist.saveCount + 1 : playlist.saveCount,
          viewCount: playlist.viewCount,
          isLiked: liked,
          isSaved: saved,
          onLike: handleLike,
          onSave: handleSave
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background px-6 py-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 px-2 mb-2 text-xs text-muted-foreground uppercase tracking-wider", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5", children: "#" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-10" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1", children: "Title" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden md:block w-[160px]", children: "Album" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3.5 w-3.5 shrink-0" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "mb-3" }),
      songsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1", children: ["ta", "tb", "tc", "td", "te"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 py-2.5 px-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-10 rounded" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-48" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-32" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-10" })
      ] }, k)) }) : songs.length === 0 && addedSongs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center gap-3 py-12 text-center",
          "data-ocid": "songs-empty",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Music2, { className: "h-10 w-10 text-muted-foreground/30" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No tracks in this playlist yet." })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col pb-4", "data-ocid": "songs-list", children: [
        songs.map((song, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(TrackRow, { song, index: i }, song.id)),
        addedSongs.map((result, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: -10 },
            animate: { opacity: 1, x: 0 },
            className: "flex items-center gap-4 px-2 py-2.5 rounded-lg hover:bg-card/60 transition-smooth",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5 text-center text-sm text-muted-foreground font-mono shrink-0", children: songs.length + i + 1 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-10 w-10 rounded shrink-0 overflow-hidden bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Music2, { className: "h-4 w-4 text-muted-foreground" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: result.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: result.artist })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-mono shrink-0", children: result.duration })
            ]
          },
          `added-${result.title}-${i}`
        ))
      ] })
    ] }),
    canEdit && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/20 px-6 py-5 border-t border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mb-3 font-display text-sm font-semibold text-foreground flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Music2, { className: "h-4 w-4 text-primary" }),
        "Add Songs"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SongSearchPicker,
        {
          existingSongs: existingForSearch,
          onAdd: handleAddSong,
          placeholder: "Search and add songs..."
        }
      )
    ] }),
    isOwner && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-muted/20 px-6 py-5 border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      CollaboratorsSection,
      {
        playlistId: id,
        initialCollabEnabled: playlist.collaborationEnabled
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
    related.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/30 px-6 py-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base font-semibold text-foreground mb-4", children: "More from Trending" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: related.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.08, duration: 0.3 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(PlaylistCard, { playlist: p })
        },
        p.id
      )) })
    ] })
  ] });
}
export {
  PlaylistDetail as default
};
