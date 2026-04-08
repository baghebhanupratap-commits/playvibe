import { a as useNavigate, j as jsxRuntimeExports, l as UserAvatar, i as cn } from "./index-2pAvMwX6.js";
import { a as EngagementBar } from "./EngagementBar-CW6ArxM1.js";
import { M as Music2 } from "./music-2-Djz9AsCg.js";
function PlaylistCover({
  coverUrl,
  title,
  size
}) {
  const sizeClass = size === "lg" ? "aspect-[4/3] w-full" : "h-14 w-14 shrink-0 rounded-lg overflow-hidden";
  if (coverUrl) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        src: coverUrl,
        alt: title,
        className: cn(sizeClass, "object-cover"),
        loading: "lazy"
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn(sizeClass, "bg-muted flex items-center justify-center"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Music2, { className: "h-6 w-6 text-muted-foreground" }) });
}
function PlaylistCard({
  playlist,
  onLike,
  onSave,
  variant = "grid",
  className
}) {
  const navigate = useNavigate();
  if (variant === "list") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "article",
      {
        className: cn(
          "group flex gap-3 rounded-lg p-3 bg-card border border-border hover:border-primary/30 transition-smooth",
          className
        ),
        "data-ocid": "playlist-card-list",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "shrink-0",
              onClick: () => navigate({ to: `/playlist/${playlist.id}` }),
              "aria-label": `View ${playlist.title}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                PlaylistCover,
                {
                  coverUrl: playlist.coverUrl,
                  title: playlist.title,
                  size: "sm"
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 flex flex-col justify-between gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: "text-left",
                onClick: () => navigate({ to: `/playlist/${playlist.id}` }),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-card-foreground truncate group-hover:text-primary transition-colors", children: playlist.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: playlist.description })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  className: "flex items-center gap-1.5",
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
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground hover:text-primary transition-colors truncate", children: playlist.creator.displayName })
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "article",
    {
      className: cn(
        "group flex flex-col rounded-xl bg-card border border-border overflow-hidden hover:border-primary/40 hover:shadow-elevated transition-smooth",
        className
      ),
      "data-ocid": "playlist-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "relative overflow-hidden text-left w-full",
            onClick: () => navigate({ to: `/playlist/${playlist.id}` }),
            "aria-label": `View playlist: ${playlist.title}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                PlaylistCover,
                {
                  coverUrl: playlist.coverUrl,
                  title: playlist.title,
                  size: "lg"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-smooth" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-2 left-2 bg-black/60 backdrop-blur-sm rounded-md px-2 py-1 text-xs text-foreground font-medium", children: [
                playlist.songCount,
                " songs"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: "text-left",
              onClick: () => navigate({ to: `/playlist/${playlist.id}` }),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-card-foreground truncate group-hover:text-primary transition-colors leading-tight", children: playlist.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-2 mt-0.5", children: playlist.description })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: "flex items-center gap-2 mt-0.5 text-left",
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
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground hover:text-primary transition-colors truncate", children: playlist.creator.displayName })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border pt-2 -mx-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            EngagementBar,
            {
              playlistId: playlist.id,
              likeCount: playlist.likeCount,
              saveCount: playlist.saveCount,
              viewCount: playlist.viewCount,
              isLiked: playlist.isLiked,
              isSaved: playlist.isSaved,
              onLike,
              onSave
            }
          ) })
        ] })
      ]
    }
  );
}
export {
  PlaylistCard as P
};
