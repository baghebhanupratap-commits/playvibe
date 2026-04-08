import { c as createLucideIcon, s as useParams, a as useNavigate, r as reactExports, w as useFollowUser, j as jsxRuntimeExports, l as UserAvatar, B as Button, U as UserPlus, m as motion, x as Separator, L as ListMusic, H as Heart, M as MOCK_FEED } from "./index-2pAvMwX6.js";
import { B as Badge } from "./badge-4ux1jIIk.js";
import { E as EmptyState } from "./EmptyState-BxgWGVaC.js";
import { P as PlaylistCard } from "./PlaylistCard-e9hrgwUp.js";
import { P as Pen } from "./pen-DZHkM-ZW.js";
import { M as Music2 } from "./music-2-Djz9AsCg.js";
import "./EngagementBar-CW6ArxM1.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M16 14h.01", key: "1gbofw" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M16 18h.01", key: "kzsmim" }]
];
const CalendarDays = createLucideIcon("calendar-days", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["line", { x1: "17", x2: "22", y1: "8", y2: "13", key: "3nzzx3" }],
  ["line", { x1: "22", x2: "17", y1: "8", y2: "13", key: "1swrse" }]
];
const UserX = createLucideIcon("user-x", __iconNode);
const MOCK_PROFILES = {
  u1: {
    id: "u1",
    displayName: "synthiomo",
    bio: "Crafting late-night electronic soundscapes. Music producer & vinyl collector from Berlin. 🎛️",
    avatarUrl: "",
    followerCount: 4200,
    followingCount: 310,
    playlistCount: 18,
    createdAt: BigInt((/* @__PURE__ */ new Date("2022-03-15")).getTime()),
    isFollowing: false
  },
  u2: {
    id: "u2",
    displayName: "bornhzdert",
    bio: "Underground vibes only. Digging through crates since '09. Lagos → London 🇳🇬🇬🇧",
    avatarUrl: "",
    followerCount: 8900,
    followingCount: 520,
    playlistCount: 31,
    createdAt: BigInt((/* @__PURE__ */ new Date("2021-07-22")).getTime()),
    isFollowing: true
  },
  u3: {
    id: "u3",
    displayName: "Michkamiomo",
    bio: "DJ & producer from Lagos. Playing stages worldwide. Afrobeats, Amapiano, House. 🎧",
    avatarUrl: "",
    followerCount: 12400,
    followingCount: 890,
    playlistCount: 47,
    createdAt: BigInt((/* @__PURE__ */ new Date("2020-11-05")).getTime()),
    isFollowing: false
  },
  u4: {
    id: "u4",
    displayName: "wavekingz",
    bio: "Curating the best beats since 2020. Taste-maker. Music journalist for NME.",
    avatarUrl: "",
    followerCount: 6700,
    followingCount: 430,
    playlistCount: 24,
    createdAt: BigInt((/* @__PURE__ */ new Date("2020-01-10")).getTime()),
    isFollowing: false
  },
  me: {
    id: "me",
    displayName: "You",
    bio: "My personal music collection. Finding new sounds daily. 🎵",
    avatarUrl: "",
    followerCount: 142,
    followingCount: 78,
    playlistCount: 5,
    createdAt: BigInt((/* @__PURE__ */ new Date("2023-08-01")).getTime()),
    isFollowing: false
  }
};
function formatNumber(n) {
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(1)}K`;
  return String(n);
}
function formatJoinDate(ts) {
  return new Date(Number(ts)).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric"
  });
}
function playlistsForUser(userId) {
  return MOCK_FEED.filter((p) => p.creator.id === userId);
}
function likedPlaylistsForUser(_userId) {
  return MOCK_FEED.filter((p) => p.isLiked).slice(0, 3);
}
const GRADIENT_STYLES = {
  u1: {
    from: "oklch(var(--color-primary) / 0.6)",
    via: "oklch(var(--color-accent) / 0.35)"
  },
  u2: { from: "oklch(0.42 0.14 55 / 0.8)", via: "oklch(0.52 0.12 75 / 0.5)" },
  u3: { from: "oklch(0.42 0.10 195 / 0.8)", via: "oklch(0.50 0.09 210 / 0.5)" },
  u4: { from: "oklch(0.42 0.18 340 / 0.8)", via: "oklch(0.48 0.15 0 / 0.5)" },
  me: {
    from: "oklch(var(--color-primary) / 0.5)",
    via: "oklch(var(--color-accent) / 0.3)"
  }
};
function StatBlock({
  value,
  label
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-0.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-xl text-foreground leading-none", children: typeof value === "number" ? formatNumber(value) : value }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground uppercase tracking-wide", children: label })
  ] });
}
function TabButton({
  icon,
  label,
  active,
  onClick,
  ocid
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick,
      "data-ocid": ocid,
      className: [
        "flex items-center gap-2 px-5 py-3.5 text-sm font-medium border-b-2 -mb-px transition-smooth",
        active ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"
      ].join(" "),
      children: [
        icon,
        label
      ]
    }
  );
}
function Profile() {
  const { id: userId } = useParams({ from: "/profile/$id" });
  const navigate = useNavigate();
  const isOwnProfile = userId === "me";
  const profile = MOCK_PROFILES[userId] ?? {
    ...MOCK_PROFILES.u1
  };
  const [following, setFollowing] = reactExports.useState(profile.isFollowing);
  const [activeTab, setActiveTab] = reactExports.useState(
    "playlists"
  );
  const followUser = useFollowUser();
  const playlists = activeTab === "playlists" ? playlistsForUser(userId) : likedPlaylistsForUser();
  const gradientStyle = GRADIENT_STYLES[userId] ?? GRADIENT_STYLES.u1;
  function handleFollow() {
    const next = !following;
    setFollowing(next);
    followUser.mutate({ targetId: userId, follow: next });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", "data-ocid": "profile-page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "h-36 sm:h-48",
        style: {
          background: `linear-gradient(135deg, ${gradientStyle.from}, ${gradientStyle.via}, transparent)`
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative px-4 sm:px-6 -mt-14 pb-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ring-4 ring-background rounded-full shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          UserAvatar,
          {
            displayName: profile.displayName,
            avatarUrl: profile.avatarUrl,
            size: "xl",
            className: "h-24 w-24 text-2xl"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 pb-1", children: isOwnProfile ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            className: "gap-1.5",
            onClick: () => navigate({ to: "/playlists" }),
            "data-ocid": "edit-profile-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "h-3.5 w-3.5" }),
              "Edit Profile"
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: following ? "outline" : "default",
            size: "sm",
            className: "gap-1.5 min-w-[110px]",
            onClick: handleFollow,
            "data-ocid": "follow-btn",
            children: following ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(UserX, { className: "h-3.5 w-3.5" }),
              "Unfollow"
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "h-3.5 w-3.5" }),
              "Follow"
            ] })
          }
        ) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          className: "mt-3 space-y-1",
          initial: { opacity: 0, y: 8 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.3 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground leading-tight", children: profile.displayName }),
              isOwnProfile && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: "You" }),
              !isOwnProfile && profile.followerCount > 1e4 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "text-xs gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent", children: "✦" }),
                " Popular"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed max-w-lg", children: profile.bio || "No bio yet." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs text-muted-foreground pt-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "h-3.5 w-3.5 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                "Joined ",
                formatJoinDate(profile.createdAt)
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          className: "flex items-center gap-6 mt-5 pt-4 border-t border-border",
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { duration: 0.4, delay: 0.12 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(StatBlock, { value: profile.followerCount, label: "Followers" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { orientation: "vertical", className: "h-8 self-center" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(StatBlock, { value: profile.followingCount, label: "Following" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { orientation: "vertical", className: "h-8 self-center" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(StatBlock, { value: profile.playlistCount, label: "Playlists" })
          ]
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky top-0 z-10 mt-5 bg-background/95 backdrop-blur-sm border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 sm:px-6 flex", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        TabButton,
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ListMusic, { className: "h-4 w-4" }),
          label: "Playlists",
          active: activeTab === "playlists",
          onClick: () => setActiveTab("playlists"),
          ocid: "tab-playlists"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        TabButton,
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "h-4 w-4" }),
          label: "Liked",
          active: activeTab === "liked",
          onClick: () => setActiveTab("liked"),
          ocid: "tab-liked"
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 sm:px-6 py-6", children: [
      isOwnProfile && activeTab === "playlists" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: -4 },
          animate: { opacity: 1, y: 0 },
          className: "mb-4 flex items-center gap-2 rounded-lg bg-muted/50 border border-border px-4 py-3 text-sm text-muted-foreground",
          "data-ocid": "private-hint",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Music2, { className: "h-4 w-4 shrink-0 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Your private playlists are visible only to you." })
          ]
        }
      ),
      playlists.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        EmptyState,
        {
          icon: activeTab === "playlists" ? ListMusic : Heart,
          title: activeTab === "playlists" ? isOwnProfile ? "No playlists yet" : `${profile.displayName} hasn't posted yet` : isOwnProfile ? "No liked playlists yet" : `${profile.displayName} hasn't liked anything yet`,
          description: isOwnProfile && activeTab === "playlists" ? "Create your first playlist and share your sound with the world." : void 0,
          action: isOwnProfile && activeTab === "playlists" ? {
            label: "Create Playlist",
            onClick: () => navigate({ to: "/create" })
          } : void 0
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
          initial: "hidden",
          animate: "visible",
          variants: {
            hidden: {},
            visible: { transition: { staggerChildren: 0.07 } }
          },
          "data-ocid": "profile-playlists-grid",
          children: playlists.map((playlist, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              variants: {
                hidden: { opacity: 0, y: 16 },
                visible: { opacity: 1, y: 0 }
              },
              transition: { duration: 0.28, delay: i * 0.05 },
              "data-ocid": `profile-playlist-${playlist.id}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(PlaylistCard, { playlist })
            },
            playlist.id
          ))
        }
      )
    ] })
  ] });
}
export {
  Profile as default
};
