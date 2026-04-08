import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, E as Primitive, i as cn, G as useComposedRefs, J as useControllableState, K as Primitive$1, N as composeEventHandlers, O as useSize, Q as createContextScope, a as useNavigate, R as useSearch, t as usePlaylist, T as useCreatePlaylist, V as useUpdatePlaylist, y as ue, B as Button, m as motion, I as Input, A as AnimatePresence, x as Separator, P as Plus, X } from "./index-2pAvMwX6.js";
import { B as Badge } from "./badge-4ux1jIIk.js";
import { A as ArrowLeft, U as Users, S as SongSearchPicker, C as Clock } from "./SongSearchPicker-hhLR_0vi.js";
import { C as ChevronDown } from "./chevron-down-OjsIDtwH.js";
import "./index-OzSXE2W2.js";
import "./music-2-Djz9AsCg.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$6 = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]];
const ChevronUp = createLucideIcon("chevron-up", __iconNode$6);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
];
const CircleAlert = createLucideIcon("circle-alert", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }]
];
const Globe = createLucideIcon("globe", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["circle", { cx: "9", cy: "12", r: "1", key: "1vctgf" }],
  ["circle", { cx: "9", cy: "5", r: "1", key: "hp0tcf" }],
  ["circle", { cx: "9", cy: "19", r: "1", key: "fkjjf6" }],
  ["circle", { cx: "15", cy: "12", r: "1", key: "1tmaij" }],
  ["circle", { cx: "15", cy: "5", r: "1", key: "19l28e" }],
  ["circle", { cx: "15", cy: "19", r: "1", key: "f4zoj3" }]
];
const GripVertical = createLucideIcon("grip-vertical", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
];
const Image = createLucideIcon("image", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
];
const Lock = createLucideIcon("lock", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M9 18V5l12-2v13", key: "1jmyc2" }],
  ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
  ["circle", { cx: "18", cy: "16", r: "3", key: "1hluhg" }]
];
const Music = createLucideIcon("music", __iconNode);
var NAME = "Label";
var Label$1 = reactExports.forwardRef((props, forwardedRef) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.label,
    {
      ...props,
      ref: forwardedRef,
      onMouseDown: (event) => {
        var _a;
        const target = event.target;
        if (target.closest("button, input, select, textarea")) return;
        (_a = props.onMouseDown) == null ? void 0 : _a.call(props, event);
        if (!event.defaultPrevented && event.detail > 1) event.preventDefault();
      }
    }
  );
});
Label$1.displayName = NAME;
var Root$1 = Label$1;
function Label({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root$1,
    {
      "data-slot": "label",
      className: cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      ),
      ...props
    }
  );
}
function usePrevious(value) {
  const ref = reactExports.useRef({ value, previous: value });
  return reactExports.useMemo(() => {
    if (ref.current.value !== value) {
      ref.current.previous = ref.current.value;
      ref.current.value = value;
    }
    return ref.current.previous;
  }, [value]);
}
var SWITCH_NAME = "Switch";
var [createSwitchContext] = createContextScope(SWITCH_NAME);
var [SwitchProvider, useSwitchContext] = createSwitchContext(SWITCH_NAME);
var Switch$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeSwitch,
      name,
      checked: checkedProp,
      defaultChecked,
      required,
      disabled,
      value = "on",
      onCheckedChange,
      form,
      ...switchProps
    } = props;
    const [button, setButton] = reactExports.useState(null);
    const composedRefs = useComposedRefs(forwardedRef, (node) => setButton(node));
    const hasConsumerStoppedPropagationRef = reactExports.useRef(false);
    const isFormControl = button ? form || !!button.closest("form") : true;
    const [checked, setChecked] = useControllableState({
      prop: checkedProp,
      defaultProp: defaultChecked ?? false,
      onChange: onCheckedChange,
      caller: SWITCH_NAME
    });
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(SwitchProvider, { scope: __scopeSwitch, checked, disabled, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Primitive$1.button,
        {
          type: "button",
          role: "switch",
          "aria-checked": checked,
          "aria-required": required,
          "data-state": getState(checked),
          "data-disabled": disabled ? "" : void 0,
          disabled,
          value,
          ...switchProps,
          ref: composedRefs,
          onClick: composeEventHandlers(props.onClick, (event) => {
            setChecked((prevChecked) => !prevChecked);
            if (isFormControl) {
              hasConsumerStoppedPropagationRef.current = event.isPropagationStopped();
              if (!hasConsumerStoppedPropagationRef.current) event.stopPropagation();
            }
          })
        }
      ),
      isFormControl && /* @__PURE__ */ jsxRuntimeExports.jsx(
        SwitchBubbleInput,
        {
          control: button,
          bubbles: !hasConsumerStoppedPropagationRef.current,
          name,
          value,
          checked,
          required,
          disabled,
          form,
          style: { transform: "translateX(-100%)" }
        }
      )
    ] });
  }
);
Switch$1.displayName = SWITCH_NAME;
var THUMB_NAME = "SwitchThumb";
var SwitchThumb = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeSwitch, ...thumbProps } = props;
    const context = useSwitchContext(THUMB_NAME, __scopeSwitch);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive$1.span,
      {
        "data-state": getState(context.checked),
        "data-disabled": context.disabled ? "" : void 0,
        ...thumbProps,
        ref: forwardedRef
      }
    );
  }
);
SwitchThumb.displayName = THUMB_NAME;
var BUBBLE_INPUT_NAME = "SwitchBubbleInput";
var SwitchBubbleInput = reactExports.forwardRef(
  ({
    __scopeSwitch,
    control,
    checked,
    bubbles = true,
    ...props
  }, forwardedRef) => {
    const ref = reactExports.useRef(null);
    const composedRefs = useComposedRefs(ref, forwardedRef);
    const prevChecked = usePrevious(checked);
    const controlSize = useSize(control);
    reactExports.useEffect(() => {
      const input = ref.current;
      if (!input) return;
      const inputProto = window.HTMLInputElement.prototype;
      const descriptor = Object.getOwnPropertyDescriptor(
        inputProto,
        "checked"
      );
      const setChecked = descriptor.set;
      if (prevChecked !== checked && setChecked) {
        const event = new Event("click", { bubbles });
        setChecked.call(input, checked);
        input.dispatchEvent(event);
      }
    }, [prevChecked, checked, bubbles]);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        type: "checkbox",
        "aria-hidden": true,
        defaultChecked: checked,
        ...props,
        tabIndex: -1,
        ref: composedRefs,
        style: {
          ...props.style,
          ...controlSize,
          position: "absolute",
          pointerEvents: "none",
          opacity: 0,
          margin: 0
        }
      }
    );
  }
);
SwitchBubbleInput.displayName = BUBBLE_INPUT_NAME;
function getState(checked) {
  return checked ? "checked" : "unchecked";
}
var Root = Switch$1;
var Thumb = SwitchThumb;
function Switch({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "switch",
      className: cn(
        "peer data-[state=checked]:bg-primary data-[state=unchecked]:bg-input focus-visible:border-ring focus-visible:ring-ring/50 dark:data-[state=unchecked]:bg-input/80 inline-flex h-[1.15rem] w-8 shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Thumb,
        {
          "data-slot": "switch-thumb",
          className: cn(
            "bg-background dark:data-[state=unchecked]:bg-foreground dark:data-[state=checked]:bg-primary-foreground pointer-events-none block size-4 rounded-full ring-0 transition-transform data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0"
          )
        }
      )
    }
  );
}
function Textarea({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "textarea",
    {
      "data-slot": "textarea",
      className: cn(
        "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      ),
      ...props
    }
  );
}
function parseDuration(value) {
  const parts = value.split(":");
  if (parts.length === 2) {
    const m = Number.parseInt(parts[0] ?? "0", 10);
    const s = Number.parseInt(parts[1] ?? "0", 10);
    if (!Number.isNaN(m) && !Number.isNaN(s)) return m * 60 + s;
  }
  const n = Number.parseInt(value, 10);
  return Number.isNaN(n) ? 0 : n;
}
function formatDurationDisplay(secs) {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}
function makeSongId() {
  return `draft_${Math.random().toString(36).slice(2, 9)}`;
}
function CoverPreviewImg({ url }) {
  const [loaded, setLoaded] = reactExports.useState(false);
  const [errored, setErrored] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    !loaded && !errored && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-full w-full items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" }) }),
    errored && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-full w-full flex-col items-center justify-center gap-2 text-destructive", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "h-8 w-8 opacity-60" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: "Invalid URL" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        src: url,
        alt: "Cover preview",
        onLoad: () => setLoaded(true),
        onError: () => setErrored(true),
        className: `h-full w-full object-cover transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0 absolute"}`
      }
    )
  ] });
}
function CoverPreview({ url }) {
  if (!url.trim()) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-full w-full flex-col items-center justify-center gap-2 text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "h-10 w-10 opacity-40" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: "Image preview" })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(CoverPreviewImg, { url }, url);
}
function SongRow({
  song,
  index,
  total,
  onChange,
  onRemove,
  onMove,
  hasError
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      layout: true,
      initial: { opacity: 0, y: 12 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, x: -20 },
      transition: { duration: 0.22 },
      "data-ocid": `song-row-${song.id}`,
      className: `rounded-xl border bg-card p-4 transition-smooth ${hasError ? "border-destructive/60" : "border-border"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(GripVertical, { className: "h-4 w-4 text-muted-foreground/40" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-xs text-muted-foreground", children: [
              "#",
              index + 1
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "ghost",
                size: "icon",
                className: "h-7 w-7",
                disabled: index === 0,
                onClick: () => onMove(song.id, "up"),
                "data-ocid": `song-move-up-${song.id}`,
                "aria-label": "Move up",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "h-3.5 w-3.5" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "ghost",
                size: "icon",
                className: "h-7 w-7",
                disabled: index === total - 1,
                onClick: () => onMove(song.id, "down"),
                "data-ocid": `song-move-down-${song.id}`,
                "aria-label": "Move down",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-3.5 w-3.5" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "ghost",
                size: "icon",
                className: "h-7 w-7 text-destructive hover:text-destructive",
                onClick: () => onRemove(song.id),
                "data-ocid": `song-remove-${song.id}`,
                "aria-label": "Remove song",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3.5 w-3.5" })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-3 sm:grid-cols-[1fr_1fr_auto]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Title *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: "Song title",
                value: song.title,
                onChange: (e) => onChange(song.id, "title", e.target.value),
                className: `h-9 text-sm ${hasError && !song.title.trim() ? "border-destructive" : ""}`,
                "data-ocid": `song-title-${song.id}`
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Artist *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: "Artist name",
                value: song.artist,
                onChange: (e) => onChange(song.id, "artist", e.target.value),
                className: `h-9 text-sm ${hasError && !song.artist.trim() ? "border-destructive" : ""}`,
                "data-ocid": `song-artist-${song.id}`
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-xs text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "mr-1 inline h-3 w-3" }),
              "Duration"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: "3:45",
                value: song.duration,
                onChange: (e) => onChange(song.id, "duration", e.target.value),
                className: "h-9 w-full text-sm sm:w-24",
                "data-ocid": `song-duration-${song.id}`
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function CreatePlaylist() {
  const navigate = useNavigate();
  const search = useSearch({ strict: false });
  const editId = search == null ? void 0 : search.id;
  const isEditing = !!editId;
  const { data: existing, isLoading: loadingExisting } = usePlaylist(
    editId ?? ""
  );
  const createMutation = useCreatePlaylist();
  const updateMutation = useUpdatePlaylist();
  const [title, setTitle] = reactExports.useState("");
  const [description, setDescription] = reactExports.useState("");
  const [coverUrl, setCoverUrl] = reactExports.useState("");
  const [isPublic, setIsPublic] = reactExports.useState(true);
  const [collaborationEnabled, setCollaborationEnabled] = reactExports.useState(false);
  const [songs, setSongs] = reactExports.useState([]);
  const [submitted, setSubmitted] = reactExports.useState(false);
  const [prefilled, setPrefilled] = reactExports.useState(false);
  const [previewUrl, setPreviewUrl] = reactExports.useState("");
  const debounceRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => setPreviewUrl(coverUrl), 600);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [coverUrl]);
  reactExports.useEffect(() => {
    if (isEditing && existing && !prefilled) {
      setTitle(existing.title);
      setDescription(existing.description);
      setCoverUrl(existing.coverUrl);
      setIsPublic(existing.isPublic);
      setCollaborationEnabled(existing.collaborationEnabled ?? false);
      setPrefilled(true);
    }
  }, [isEditing, existing, prefilled]);
  const addSong = reactExports.useCallback(() => {
    setSongs((prev) => [
      ...prev,
      { id: makeSongId(), title: "", artist: "", duration: "" }
    ]);
  }, []);
  const addSongFromSearch = reactExports.useCallback((result) => {
    const key = `${result.title.toLowerCase()}__${result.artist.toLowerCase()}`;
    setSongs((prev) => {
      const exists = prev.some(
        (s) => `${s.title.toLowerCase()}__${s.artist.toLowerCase()}` === key
      );
      if (exists) {
        ue.warning("Song already in playlist", {
          description: `"${result.title}" by ${result.artist} is already queued.`
        });
        return prev;
      }
      return [
        ...prev,
        {
          id: makeSongId(),
          title: result.title,
          artist: result.artist,
          duration: result.duration
        }
      ];
    });
  }, []);
  const updateSong = reactExports.useCallback(
    (id, field, value) => {
      setSongs(
        (prev) => prev.map((s) => s.id === id ? { ...s, [field]: value } : s)
      );
    },
    []
  );
  const removeSong = reactExports.useCallback((id) => {
    setSongs((prev) => prev.filter((s) => s.id !== id));
  }, []);
  const moveSong = reactExports.useCallback((id, direction) => {
    setSongs((prev) => {
      const idx = prev.findIndex((s) => s.id === id);
      if (idx < 0) return prev;
      const next = [...prev];
      const swapIdx = direction === "up" ? idx - 1 : idx + 1;
      if (swapIdx < 0 || swapIdx >= next.length) return prev;
      [next[idx], next[swapIdx]] = [next[swapIdx], next[idx]];
      return next;
    });
  }, []);
  const titleError = submitted && !title.trim();
  const songsError = submitted && songs.length === 0;
  const songFieldErrors = submitted ? new Set(
    songs.filter((s) => !s.title.trim() || !s.artist.trim()).map((s) => s.id)
  ) : /* @__PURE__ */ new Set();
  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    if (!title.trim()) {
      ue.error("Playlist title is required");
      return;
    }
    if (songs.length === 0) {
      ue.error("Add at least one song to your playlist");
      return;
    }
    const invalidSong = songs.find((s) => !s.title.trim() || !s.artist.trim());
    if (invalidSong) {
      ue.error("All songs must have a title and artist");
      return;
    }
    try {
      if (isEditing && editId) {
        await updateMutation.mutateAsync({
          id: editId,
          args: {
            title: title.trim(),
            description: description.trim(),
            coverUrl: coverUrl.trim(),
            isPublic,
            collaborationEnabled
          }
        });
        ue.success("Playlist updated!");
        navigate({ to: `/playlist/${editId}` });
      } else {
        const result = await createMutation.mutateAsync({
          title: title.trim(),
          description: description.trim(),
          coverUrl: coverUrl.trim(),
          isPublic,
          collaborationEnabled
        });
        ue.success("Playlist created!");
        const newId = (result == null ? void 0 : result.id) ?? "new";
        navigate({ to: `/playlist/${newId}` });
      }
    } catch {
      ue.error("Something went wrong. Please try again.");
    }
  }
  const isLoading = loadingExisting && isEditing;
  const isSaving = createMutation.isPending || updateMutation.isPending;
  const totalDuration = songs.reduce(
    (acc, s) => acc + parseDuration(s.duration),
    0
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky top-0 z-20 border-b border-border bg-card/90 backdrop-blur-md shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex max-w-3xl items-center gap-4 px-4 py-3 sm:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          variant: "ghost",
          size: "icon",
          onClick: () => navigate({ to: "/playlists" }),
          "data-ocid": "create-cancel",
          className: "shrink-0",
          "aria-label": "Cancel and go back",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-5 w-5" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "truncate font-display text-lg font-bold", children: isEditing ? "Edit Playlist" : "New Playlist" }),
        isEditing && existing && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "truncate text-xs text-muted-foreground", children: [
          "Editing: ",
          existing.title
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "submit",
          form: "create-playlist-form",
          disabled: isSaving || isLoading,
          "data-ocid": "create-submit",
          className: "shrink-0 gradient-primary font-semibold text-primary-foreground",
          children: isSaving ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" }),
            "Saving…"
          ] }) : isEditing ? "Save Changes" : "Create"
        }
      )
    ] }) }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-64 items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "form",
      {
        id: "create-playlist-form",
        onSubmit: handleSubmit,
        className: "mx-auto max-w-3xl space-y-8 px-4 py-8 sm:px-6",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.section,
            {
              initial: { opacity: 0, y: 16 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.3 },
              className: "rounded-2xl border border-border bg-card p-6 shadow-card",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-5 font-display text-xs font-semibold uppercase tracking-widest text-muted-foreground", children: "Playlist Info" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-6 sm:flex-row", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "relative h-36 w-36 overflow-hidden rounded-xl border-2 border-dashed border-border bg-muted/40 transition-smooth hover:border-primary/40",
                      "data-ocid": "cover-preview",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(CoverPreview, { url: previewUrl })
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Label,
                        {
                          htmlFor: "playlist-title",
                          className: "text-sm font-medium",
                          children: [
                            "Title ",
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          id: "playlist-title",
                          placeholder: "My awesome playlist",
                          value: title,
                          onChange: (e) => setTitle(e.target.value),
                          className: titleError ? "border-destructive focus-visible:ring-destructive" : "",
                          "data-ocid": "playlist-title",
                          maxLength: 80
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: titleError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        motion.p,
                        {
                          initial: { opacity: 0, height: 0 },
                          animate: { opacity: 1, height: "auto" },
                          exit: { opacity: 0, height: 0 },
                          className: "flex items-center gap-1 text-xs text-destructive",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-3 w-3" }),
                            "Title is required"
                          ]
                        }
                      ) })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Label,
                        {
                          htmlFor: "playlist-desc",
                          className: "text-sm font-medium",
                          children: "Description"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Textarea,
                        {
                          id: "playlist-desc",
                          placeholder: "What's this playlist about?",
                          value: description,
                          onChange: (e) => setDescription(e.target.value),
                          rows: 2,
                          className: "resize-none text-sm",
                          "data-ocid": "playlist-description",
                          maxLength: 300
                        }
                      )
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-5" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cover-url", className: "text-sm font-medium", children: "Cover Image URL" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "cover-url",
                      placeholder: "https://example.com/cover.jpg",
                      value: coverUrl,
                      onChange: (e) => setCoverUrl(e.target.value),
                      "data-ocid": "playlist-cover-url"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Paste a direct image link — preview updates automatically" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-5" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                    isPublic ? /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "h-4 w-4 text-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "h-4 w-4 text-muted-foreground" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-0.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-medium", children: isPublic ? "Public playlist" : "Private playlist" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: isPublic ? "Appears in the feed, can be liked and saved" : "Only visible to you" })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Switch,
                    {
                      checked: isPublic,
                      onCheckedChange: setIsPublic,
                      "data-ocid": "playlist-public-toggle"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-5" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Users,
                      {
                        className: `h-4 w-4 ${collaborationEnabled ? "text-primary" : "text-muted-foreground"}`
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-0.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-medium", children: "Allow Collaboration" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: collaborationEnabled ? "Others with the invite link can add songs" : "Only you can edit this playlist" })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Switch,
                    {
                      checked: collaborationEnabled,
                      onCheckedChange: setCollaborationEnabled,
                      "data-ocid": "playlist-collab-toggle"
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.section,
            {
              initial: { opacity: 0, y: 16 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.3, delay: 0.08 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Music, { className: "h-5 w-5 text-primary" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base font-bold", children: "Songs" }),
                    songs.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "text-xs", children: [
                      songs.length,
                      " • ",
                      formatDurationDisplay(totalDuration)
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      type: "button",
                      variant: "outline",
                      size: "sm",
                      onClick: addSong,
                      "data-ocid": "add-song-btn",
                      className: "gap-1.5 font-medium",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
                        "Add Manually"
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SongSearchPicker,
                  {
                    existingSongs: songs,
                    onAdd: addSongFromSearch
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: songsError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, height: 0 },
                    animate: { opacity: 1, height: "auto" },
                    exit: { opacity: 0, height: 0 },
                    className: "mb-4 flex items-center gap-2 rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive",
                    "data-ocid": "songs-error",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-4 w-4 shrink-0" }),
                      "Add at least one song to create a playlist"
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "popLayout", children: songs.map((song, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SongRow,
                    {
                      song,
                      index,
                      total: songs.length,
                      onChange: updateSong,
                      onRemove: removeSong,
                      onMove: moveSong,
                      hasError: submitted && songFieldErrors.has(song.id)
                    },
                    song.id
                  )) }),
                  songs.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    motion.button,
                    {
                      type: "button",
                      onClick: addSong,
                      whileHover: { scale: 1.01 },
                      whileTap: { scale: 0.99 },
                      "data-ocid": "songs-empty-add",
                      className: "flex w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-border bg-muted/20 py-14 text-muted-foreground transition-smooth hover:border-primary/40 hover:bg-muted/40 hover:text-foreground",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded-full bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Music, { className: "h-6 w-6 text-primary" }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 text-center", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold", children: "No songs yet" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs", children: "Search above or click to add manually" })
                        ] })
                      ]
                    }
                  ),
                  songs.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: addSong,
                      "data-ocid": "add-song-inline",
                      className: "flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-border py-3 text-sm text-muted-foreground transition-smooth hover:border-primary/40 hover:text-foreground",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
                        "Add another song manually"
                      ]
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.3, delay: 0.15 },
              className: "flex items-center justify-between gap-4 pb-12",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    variant: "ghost",
                    onClick: () => navigate({ to: "/playlists" }),
                    "data-ocid": "create-cancel-bottom",
                    children: "Cancel"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "submit",
                    disabled: isSaving,
                    "data-ocid": "create-submit-bottom",
                    className: "gradient-primary px-8 font-semibold text-primary-foreground",
                    children: isSaving ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" }),
                      "Saving…"
                    ] }) : isEditing ? "Save Changes" : "Create Playlist"
                  }
                )
              ]
            }
          )
        ]
      }
    )
  ] });
}
export {
  CreatePlaylist as default
};
