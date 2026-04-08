import { Button } from "@/components/ui/button";
import { useNavigate, useParams } from "@tanstack/react-router";
import { CheckCircle2, ListMusic, Loader2, XCircle } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useJoinCollaboration } from "../hooks/useQueries";

type JoinState = "joining" | "success" | "error";

export default function AcceptInvitePage() {
  const { inviteCode } = useParams({ strict: false }) as { inviteCode: string };
  const navigate = useNavigate();
  const joinMutation = useJoinCollaboration();

  const [state, setState] = useState<JoinState>("joining");
  const [errorMsg, setErrorMsg] = useState("");

  // Stable ref so we can call inside useEffect without capturing stale deps
  const mutateRef = useRef(joinMutation.mutate);
  mutateRef.current = joinMutation.mutate;

  const handleJoin = useCallback(() => {
    if (!inviteCode) {
      setState("error");
      setErrorMsg("No invite code provided.");
      return;
    }
    mutateRef.current(inviteCode, {
      onSuccess: (result) => {
        if (result?.err) {
          setState("error");
          setErrorMsg(result.err);
        } else {
          setState("success");
        }
      },
      onError: (err) => {
        setState("error");
        setErrorMsg(err.message ?? "Something went wrong.");
      },
    });
  }, [inviteCode]);

  useEffect(() => {
    handleJoin();
  }, [handleJoin]);

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md rounded-2xl border border-border bg-card p-8 shadow-card text-center"
        data-ocid="accept-invite-card"
      >
        {state === "joining" && (
          <>
            <div className="mb-5 flex justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Loader2 className="h-8 w-8 text-primary animate-spin" />
              </div>
            </div>
            <h1 className="font-display text-xl font-bold text-foreground">
              Joining playlist...
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Verifying your invite link. This will only take a moment.
            </p>
          </>
        )}

        {state === "success" && (
          <>
            <div className="mb-5 flex justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10">
                <CheckCircle2 className="h-8 w-8 text-emerald-500" />
              </div>
            </div>
            <h1 className="font-display text-xl font-bold text-foreground">
              You're in! 🎉
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              You've joined as a collaborator. You can now add, remove, and
              reorder songs in the playlist.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Button
                onClick={() => navigate({ to: "/playlists" })}
                className="gradient-primary font-semibold text-primary-foreground gap-2"
                data-ocid="go-to-playlist-btn"
              >
                <ListMusic className="h-4 w-4" />
                View My Playlists
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate({ to: "/" })}
                data-ocid="go-home-btn"
              >
                Back to Home
              </Button>
            </div>
          </>
        )}

        {state === "error" && (
          <>
            <div className="mb-5 flex justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
                <XCircle className="h-8 w-8 text-destructive" />
              </div>
            </div>
            <h1 className="font-display text-xl font-bold text-foreground">
              Invite failed
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              {errorMsg || "This invite link is invalid or has expired."}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Button
                variant="outline"
                onClick={() => navigate({ to: "/" })}
                data-ocid="invite-error-home-btn"
              >
                Back to Home
              </Button>
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
}
