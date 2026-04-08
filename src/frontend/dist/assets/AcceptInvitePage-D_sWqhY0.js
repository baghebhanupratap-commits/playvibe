import { c as createLucideIcon, s as useParams, a as useNavigate, $ as useJoinCollaboration, r as reactExports, j as jsxRuntimeExports, m as motion, B as Button, L as ListMusic } from "./index-2pAvMwX6.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const CircleCheck = createLucideIcon("circle-check", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
];
const CircleX = createLucideIcon("circle-x", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]];
const LoaderCircle = createLucideIcon("loader-circle", __iconNode);
function AcceptInvitePage() {
  const { inviteCode } = useParams({ strict: false });
  const navigate = useNavigate();
  const joinMutation = useJoinCollaboration();
  const [state, setState] = reactExports.useState("joining");
  const [errorMsg, setErrorMsg] = reactExports.useState("");
  const mutateRef = reactExports.useRef(joinMutation.mutate);
  mutateRef.current = joinMutation.mutate;
  const handleJoin = reactExports.useCallback(() => {
    if (!inviteCode) {
      setState("error");
      setErrorMsg("No invite code provided.");
      return;
    }
    mutateRef.current(inviteCode, {
      onSuccess: (result) => {
        if (result == null ? void 0 : result.err) {
          setState("error");
          setErrorMsg(result.err);
        } else {
          setState("success");
        }
      },
      onError: (err) => {
        setState("error");
        setErrorMsg(err.message ?? "Something went wrong.");
      }
    });
  }, [inviteCode]);
  reactExports.useEffect(() => {
    handleJoin();
  }, [handleJoin]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-[70vh] flex-col items-center justify-center px-6 py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.4 },
      className: "w-full max-w-md rounded-2xl border border-border bg-card p-8 shadow-card text-center",
      "data-ocid": "accept-invite-card",
      children: [
        state === "joining" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-5 flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-16 w-16 items-center justify-center rounded-full bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-8 w-8 text-primary animate-spin" }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl font-bold text-foreground", children: "Joining playlist..." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Verifying your invite link. This will only take a moment." })
        ] }),
        state === "success" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-5 flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-8 w-8 text-emerald-500" }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl font-bold text-foreground", children: "You're in! 🎉" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "You've joined as a collaborator. You can now add, remove, and reorder songs in the playlist." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                onClick: () => navigate({ to: "/playlists" }),
                className: "gradient-primary font-semibold text-primary-foreground gap-2",
                "data-ocid": "go-to-playlist-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ListMusic, { className: "h-4 w-4" }),
                  "View My Playlists"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                onClick: () => navigate({ to: "/" }),
                "data-ocid": "go-home-btn",
                children: "Back to Home"
              }
            )
          ] })
        ] }),
        state === "error" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-5 flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-8 w-8 text-destructive" }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl font-bold text-foreground", children: "Invite failed" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: errorMsg || "This invite link is invalid or has expired." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              onClick: () => navigate({ to: "/" }),
              "data-ocid": "invite-error-home-btn",
              children: "Back to Home"
            }
          ) })
        ] })
      ]
    }
  ) });
}
export {
  AcceptInvitePage as default
};
