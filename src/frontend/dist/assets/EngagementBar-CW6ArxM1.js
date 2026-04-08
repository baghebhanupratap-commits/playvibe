import { c as createLucideIcon, j as jsxRuntimeExports, B as Button, H as Heart, i as cn, k as Bookmark, y as ue } from "./index-2pAvMwX6.js";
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
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
];
const Eye = createLucideIcon("eye", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }],
  ["circle", { cx: "6", cy: "12", r: "3", key: "w7nqdw" }],
  ["circle", { cx: "18", cy: "19", r: "3", key: "1xt0gg" }],
  ["line", { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49", key: "47mynk" }],
  ["line", { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49", key: "1n3mei" }]
];
const Share2 = createLucideIcon("share-2", __iconNode);
function formatCount(n) {
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(1)}K`;
  return n.toString();
}
function EngagementBar({
  playlistId,
  likeCount,
  saveCount,
  viewCount,
  isLiked,
  isSaved,
  onLike,
  onSave,
  className,
  compact
}) {
  function handleShare() {
    const url = `${window.location.origin}/playlist/${playlistId}`;
    navigator.clipboard.writeText(url).then(() => {
      ue.success("Link copied to clipboard!");
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn("flex items-center gap-1", className),
      "data-ocid": "engagement-bar",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "ghost",
            size: compact ? "sm" : "default",
            className: cn(
              "gap-1.5 font-medium transition-smooth",
              isLiked ? "text-accent hover:text-accent/80" : "text-muted-foreground hover:text-accent"
            ),
            onClick: () => onLike == null ? void 0 : onLike(playlistId, !isLiked),
            "aria-label": isLiked ? "Unlike playlist" : "Like playlist",
            "data-ocid": "like-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: cn("h-4 w-4", isLiked && "fill-current") }),
              !compact && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatCount(likeCount) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "ghost",
            size: compact ? "sm" : "default",
            className: cn(
              "gap-1.5 font-medium transition-smooth",
              isSaved ? "text-primary hover:text-primary/80" : "text-muted-foreground hover:text-primary"
            ),
            onClick: () => onSave == null ? void 0 : onSave(playlistId, !isSaved),
            "aria-label": isSaved ? "Unsave playlist" : "Save playlist",
            "data-ocid": "save-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Bookmark, { className: cn("h-4 w-4", isSaved && "fill-current") }),
              !compact && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatCount(saveCount) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 px-3 text-muted-foreground text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "h-4 w-4" }),
          !compact && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatCount(viewCount) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "ghost",
            size: compact ? "sm" : "default",
            className: "gap-1.5 text-muted-foreground hover:text-foreground transition-smooth",
            onClick: handleShare,
            "aria-label": "Share playlist",
            "data-ocid": "share-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "h-4 w-4" }),
              !compact && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Share" })
            ]
          }
        )
      ]
    }
  );
}
export {
  Eye as E,
  EngagementBar as a
};
