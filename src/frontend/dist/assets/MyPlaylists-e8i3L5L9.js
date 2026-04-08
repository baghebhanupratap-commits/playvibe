import { a as useNavigate, u as useAuth, n as useUserPlaylists, f as useLikePlaylist, g as useSavePlaylist, j as jsxRuntimeExports, L as ListMusic, B as Button, P as Plus, o as LoadingSpinner, m as motion } from "./index-2pAvMwX6.js";
import { E as EmptyState } from "./EmptyState-BxgWGVaC.js";
import { P as PlaylistCard } from "./PlaylistCard-e9hrgwUp.js";
import "./EngagementBar-CW6ArxM1.js";
import "./music-2-Djz9AsCg.js";
function MyPlaylists() {
  const navigate = useNavigate();
  const { isAuthenticated, principalId } = useAuth();
  const { data: playlists, isLoading } = useUserPlaylists(principalId ?? "");
  const { mutate: likePlaylist } = useLikePlaylist();
  const { mutate: savePlaylist } = useSavePlaylist();
  const feedPlaylists = (playlists ?? []).map((p) => ({
    ...p,
    creator: {
      id: principalId ?? "",
      displayName: "You",
      bio: "",
      avatarUrl: "",
      followerCount: 0,
      followingCount: 0,
      playlistCount: (playlists == null ? void 0 : playlists.length) ?? 0,
      createdAt: BigInt(Date.now())
    },
    likeCount: 0,
    saveCount: 0,
    viewCount: 0,
    isLiked: false,
    isSaved: false,
    collaborationEnabled: false
  }));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col gap-6 p-4 lg:p-6",
      "data-ocid": "my-playlists-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ListMusic, { className: "h-5 w-5 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-xl text-foreground", children: "My Playlists" })
          ] }),
          isAuthenticated && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              className: "gap-1.5",
              onClick: () => navigate({ to: "/create" }),
              "data-ocid": "create-playlist-page-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
                "New Playlist"
              ]
            }
          )
        ] }),
        !isAuthenticated ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          EmptyState,
          {
            icon: ListMusic,
            title: "Sign in to view your playlists",
            description: "Create and manage your music playlists after signing in.",
            action: { label: "Sign in", onClick: () => navigate({ to: "/" }) }
          }
        ) : isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-[40vh] items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "lg", label: "Loading playlists..." }) }) : feedPlaylists.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          EmptyState,
          {
            icon: ListMusic,
            title: "No playlists yet",
            description: "Create your first playlist and share your sound with the world.",
            action: {
              label: "Create Playlist",
              onClick: () => navigate({ to: "/create" })
            }
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4",
            "data-ocid": "my-playlists-grid",
            children: feedPlaylists.map((playlist, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, scale: 0.96 },
                animate: { opacity: 1, scale: 1 },
                transition: { duration: 0.3, delay: i * 0.06 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  PlaylistCard,
                  {
                    playlist,
                    onLike: (id, liked) => likePlaylist({ id, liked }),
                    onSave: (id, saved) => savePlaylist({ id, saved })
                  }
                )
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
  MyPlaylists as default
};
