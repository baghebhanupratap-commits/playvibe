import { c as createLucideIcon, r as reactExports, W as useSearchSongs, j as jsxRuntimeExports, h as Search, I as Input, B as Button, P as Plus, i as cn } from "./index-2pAvMwX6.js";
import { B as Badge } from "./badge-4ux1jIIk.js";
import { a as SiApplemusic, S as SiSpotify } from "./index-OzSXE2W2.js";
import { M as Music2 } from "./music-2-Djz9AsCg.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const Users = createLucideIcon("users", __iconNode);
const APPLE_MUSIC_ARTISTS = /* @__PURE__ */ new Set([
  "Taylor Swift",
  "Frank Ocean",
  "Drake",
  "Beyoncé"
]);
function getFamousArtistIcon(famousArtist) {
  if (APPLE_MUSIC_ARTISTS.has(famousArtist)) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(SiApplemusic, { className: "h-3.5 w-3.5 text-pink-500" });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(SiSpotify, { className: "h-3.5 w-3.5 text-emerald-500" });
}
function SongSearchPicker({
  onAdd,
  existingSongs,
  className,
  placeholder = "Search songs worldwide..."
}) {
  const [query, setQuery] = reactExports.useState("");
  const [debouncedQuery, setDebouncedQuery] = reactExports.useState("");
  const [open, setOpen] = reactExports.useState(false);
  const containerRef = reactExports.useRef(null);
  const inputRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(query), 300);
    return () => clearTimeout(t);
  }, [query]);
  const { data: results = [], isFetching } = useSearchSongs(debouncedQuery);
  reactExports.useEffect(() => {
    function handleClick(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);
  function isDuplicate(song) {
    return existingSongs.some(
      (s) => s.title.toLowerCase() === song.title.toLowerCase() && s.artist.toLowerCase() === song.artist.toLowerCase()
    );
  }
  function handleAdd(song) {
    var _a;
    onAdd(song);
    setQuery("");
    setDebouncedQuery("");
    setOpen(false);
    (_a = inputRef.current) == null ? void 0 : _a.focus();
  }
  const showDropdown = open && debouncedQuery.trim().length > 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: containerRef, className: cn("relative", className), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "pointer-events-none absolute left-3 h-4 w-4 text-muted-foreground" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          ref: inputRef,
          placeholder,
          value: query,
          onChange: (e) => {
            setQuery(e.target.value);
            setOpen(true);
          },
          onFocus: () => setOpen(true),
          className: "pl-9 pr-4 bg-muted/60 border-transparent focus:border-primary focus:bg-background transition-smooth",
          "data-ocid": "song-search-input",
          autoComplete: "off"
        }
      ),
      isFetching && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute right-3 h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" })
    ] }),
    showDropdown && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute z-50 mt-1 w-full overflow-hidden rounded-xl border border-border bg-card shadow-lg",
        "data-ocid": "song-search-results",
        children: results.length === 0 && !isFetching ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2 py-8 text-center text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Music2, { className: "h-7 w-7 opacity-30" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm", children: [
            'No songs found for "',
            debouncedQuery,
            '"'
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "max-h-72 overflow-y-auto py-1", children: results.map((song, i) => {
          const dupe = isDuplicate(song);
          return /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: cn(
                "flex items-center gap-3 px-3 py-2.5 transition-colors",
                dupe ? "opacity-50 cursor-not-allowed" : "hover:bg-muted/60 cursor-pointer"
              ),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Music2, { className: "h-4 w-4 text-muted-foreground" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate text-sm font-medium text-foreground leading-tight", children: song.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mt-0.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate text-xs text-muted-foreground", children: song.artist }),
                    song.famousArtist && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Badge,
                      {
                        variant: "secondary",
                        className: "flex items-center gap-1 px-1.5 py-0 text-[10px] font-medium leading-4 shrink-0",
                        children: [
                          getFamousArtistIcon(song.famousArtist),
                          song.famousArtist
                        ]
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex shrink-0 items-center gap-1 text-xs text-muted-foreground font-mono", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3 w-3" }),
                  song.duration
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    size: "icon",
                    variant: dupe ? "ghost" : "outline",
                    className: cn(
                      "h-7 w-7 shrink-0 transition-smooth",
                      !dupe && "hover:border-primary hover:text-primary"
                    ),
                    disabled: dupe,
                    onClick: () => !dupe && handleAdd(song),
                    "data-ocid": `song-add-${i}`,
                    "aria-label": dupe ? "Already added" : `Add ${song.title}`,
                    title: dupe ? "Already in playlist" : `Add ${song.title}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5" })
                  }
                )
              ]
            }
          ) }, `${song.title}-${song.artist}-${i}`);
        }) })
      }
    )
  ] });
}
export {
  ArrowLeft as A,
  Clock as C,
  SongSearchPicker as S,
  Users as U
};
