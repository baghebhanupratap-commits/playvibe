import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  Clock,
  Copy,
  Edit2,
  Music2,
  Trash2,
  UserCheck,
  UserMinus,
  UserPlus,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { EngagementBar } from "../components/EngagementBar";
import { PlaylistCard } from "../components/PlaylistCard";
import { SongSearchPicker } from "../components/SongSearchPicker";
import { UserAvatar } from "../components/UserAvatar";
import {
  useEnableCollaboration,
  useFollowUser,
  useGetCollaborators,
  useLikePlaylist,
  usePlaylist,
  usePlaylistSongs,
  useRemoveCollaborator,
  useSavePlaylist,
  useTrending,
} from "../hooks/useQueries";
import type { Song, SongResult } from "../types";

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toString();
}

// ─── Loading skeleton ───────────────────────────────────────────────────────

function DetailSkeleton() {
  return (
    <div className="flex flex-col gap-0" data-ocid="playlist-detail-skeleton">
      <Skeleton className="w-full rounded-none" style={{ height: 320 }} />
      <div className="px-6 py-6 space-y-4">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-4 w-full max-w-lg" />
        <Skeleton className="h-4 w-72" />
        <div className="flex gap-3 items-center">
          <Skeleton className="h-12 w-12 rounded-full" />
          <div className="space-y-1.5">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-20" />
          </div>
          <Skeleton className="h-9 w-24 rounded-full ml-2" />
        </div>
        <div className="flex gap-2">
          {["ba", "bb", "bc"].map((k) => (
            <Skeleton key={k} className="h-9 w-20" />
          ))}
        </div>
        <Separator />
        {["sa", "sb", "sc", "sd", "se"].map((k) => (
          <div key={k} className="flex items-center gap-4 py-2">
            <Skeleton className="h-4 w-5" />
            <Skeleton className="h-10 w-10 rounded" />
            <div className="flex-1 space-y-1.5">
              <Skeleton className="h-4 w-48" />
              <Skeleton className="h-3 w-32" />
            </div>
            <Skeleton className="h-4 w-10" />
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Individual track row ───────────────────────────────────────────────────

function TrackRow({ song, index }: { song: Song; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.04, duration: 0.25 }}
      className={cn(
        "group flex items-center gap-4 px-2 py-2.5 rounded-lg",
        "hover:bg-card/60 transition-smooth cursor-default",
      )}
      data-ocid="track-row"
    >
      <span className="w-5 text-center text-sm text-muted-foreground font-mono group-hover:text-primary transition-colors shrink-0">
        {index + 1}
      </span>
      <div className="h-10 w-10 rounded shrink-0 overflow-hidden bg-muted flex items-center justify-center">
        {song.coverUrl ? (
          <img
            src={song.coverUrl}
            alt={song.title}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <Music2 className="h-4 w-4 text-muted-foreground" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate leading-tight">
          {song.title}
        </p>
        <p className="text-xs text-muted-foreground truncate">{song.artist}</p>
      </div>
      <p className="hidden md:block text-xs text-muted-foreground truncate max-w-[160px]">
        {song.album}
      </p>
      <span className="text-xs text-muted-foreground font-mono shrink-0">
        {formatDuration(song.duration)}
      </span>
    </motion.div>
  );
}

// ─── Collaborators section ──────────────────────────────────────────────────

function CollaboratorsSection({
  playlistId,
  initialCollabEnabled,
}: { playlistId: string; initialCollabEnabled: boolean }) {
  const { data: collaborators = [] } = useGetCollaborators(playlistId);
  const enableCollab = useEnableCollaboration();
  const removeCollab = useRemoveCollaborator();
  const [collabEnabled, setCollabEnabled] = useState(initialCollabEnabled);
  const [inviteCode, setInviteCode] = useState<string | null>(
    initialCollabEnabled ? "inv_p1abc123" : null,
  );

  function handleToggle() {
    const next = !collabEnabled;
    enableCollab.mutate(
      { playlistId, enable: next },
      {
        onSuccess: (result) => {
          setCollabEnabled(next);
          if (next && result?.ok) setInviteCode(result.ok);
          else if (!next) setInviteCode(null);
          toast.success(
            next ? "Collaboration enabled" : "Collaboration disabled",
          );
        },
      },
    );
  }

  function handleCopyInvite() {
    if (!inviteCode) return;
    const url = `${window.location.origin}/accept-invite/${inviteCode}`;
    navigator.clipboard.writeText(url).then(() => {
      toast.success("Invite link copied!", {
        description: "Share it with collaborators",
      });
    });
  }

  function handleRemove(userId: string) {
    removeCollab.mutate(
      { playlistId, userId },
      {
        onSuccess: () => toast.success("Collaborator removed"),
        onError: () => toast.error("Could not remove collaborator"),
      },
    );
  }

  return (
    <div
      className="bg-muted/20 border border-border rounded-2xl p-5 space-y-4"
      data-ocid="collaborators-section"
    >
      {/* Header row */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-primary" />
          <h3 className="font-display text-sm font-semibold text-foreground">
            Collaboration
          </h3>
          {collabEnabled && (
            <Badge variant="secondary" className="text-xs">
              Active
            </Badge>
          )}
        </div>
        <button
          type="button"
          onClick={handleToggle}
          disabled={enableCollab.isPending}
          className={cn(
            "flex h-6 w-11 items-center rounded-full px-0.5 transition-colors",
            collabEnabled ? "bg-primary" : "bg-muted-foreground/30",
          )}
          aria-label={
            collabEnabled ? "Disable collaboration" : "Enable collaboration"
          }
          data-ocid="collab-toggle"
        >
          <span
            className={cn(
              "h-5 w-5 rounded-full shadow-sm transition-transform bg-background",
              collabEnabled ? "translate-x-5" : "translate-x-0",
            )}
          />
        </button>
      </div>

      {/* Invite link */}
      {collabEnabled && inviteCode && (
        <div className="space-y-1.5">
          <p className="text-xs text-muted-foreground">Invite link</p>
          <div className="flex gap-2">
            <Input
              readOnly
              value={`${window.location.origin}/accept-invite/${inviteCode}`}
              className="h-8 text-xs bg-muted/60 font-mono"
              data-ocid="invite-link-input"
            />
            <Button
              type="button"
              size="sm"
              variant="outline"
              className="h-8 shrink-0 gap-1.5 text-xs"
              onClick={handleCopyInvite}
              data-ocid="copy-invite-btn"
            >
              <Copy className="h-3.5 w-3.5" />
              Copy
            </Button>
          </div>
        </div>
      )}

      {/* Collaborator list */}
      {collaborators.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs text-muted-foreground">
            {collaborators.length} collaborator
            {collaborators.length !== 1 ? "s" : ""}
          </p>
          <div className="space-y-2">
            {collaborators.map((collab) => (
              <div
                key={collab.id}
                className="flex items-center justify-between gap-3"
                data-ocid={`collaborator-row-${collab.id}`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <UserAvatar
                    displayName={collab.displayName}
                    avatarUrl={collab.avatarUrl}
                    size="sm"
                  />
                  <span className="text-sm font-medium text-foreground truncate">
                    {collab.displayName}
                  </span>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 shrink-0 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                  onClick={() => handleRemove(collab.id)}
                  aria-label={`Remove ${collab.displayName}`}
                  data-ocid={`remove-collab-${collab.id}`}
                >
                  <UserMinus className="h-3.5 w-3.5" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Main page ──────────────────────────────────────────────────────────────

export default function PlaylistDetail() {
  const { id } = useParams({ from: "/playlist/$id" });
  const navigate = useNavigate();

  const { data: playlist, isLoading } = usePlaylist(id);
  const { data: songs = [], isLoading: songsLoading } = usePlaylistSongs(id);
  const { data: trending = [] } = useTrending(0, 10);

  const likeMutation = useLikePlaylist();
  const saveMutation = useSavePlaylist();
  const followMutation = useFollowUser();

  // Local optimistic state
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [followed, setFollowed] = useState(false);

  // Queue for songs added by collaborators/owner in this session
  const [addedSongs, setAddedSongs] = useState<SongResult[]>([]);

  useEffect(() => {
    if (playlist) {
      setLiked(playlist.isLiked);
      setSaved(playlist.isSaved);
    }
  }, [playlist]);

  const handleLike = (pid: string, newLiked: boolean) => {
    setLiked(newLiked);
    likeMutation.mutate({ id: pid, liked: newLiked });
  };

  const handleSave = (pid: string, newSaved: boolean) => {
    setSaved(newSaved);
    saveMutation.mutate({ id: pid, saved: newSaved });
    toast.success(newSaved ? "Saved to your library" : "Removed from library");
  };

  const handleFollow = () => {
    if (!playlist) return;
    const next = !followed;
    setFollowed(next);
    followMutation.mutate({ targetId: playlist.creator.id, follow: next });
    toast.success(
      next
        ? `Following ${playlist.creator.displayName}`
        : `Unfollowed ${playlist.creator.displayName}`,
    );
  };

  const handleDelete = () => {
    toast.success("Playlist deleted");
    navigate({ to: "/" });
  };

  function handleAddSong(result: SongResult) {
    const isDupe = [...songs, ...addedSongs].some((s) =>
      "title" in s
        ? s.title.toLowerCase() === result.title.toLowerCase() &&
          ("artist" in s
            ? s.artist.toLowerCase() === result.artist.toLowerCase()
            : false)
        : false,
    );
    if (isDupe) {
      toast.warning(`"${result.title}" is already in this playlist`);
      return;
    }
    setAddedSongs((prev) => [...prev, result]);
    toast.success(`Added "${result.title}" to playlist`);
  }

  // Demo: p1 belongs to current user; also simulate collaborator on p6
  const isOwner = playlist?.id === "p1";
  const isCollaborator = playlist?.id === "p6";
  const canEdit = isOwner || isCollaborator;

  // Build existing songs set for duplicate detection
  const existingForSearch = [
    ...songs.map((s) => ({ title: s.title, artist: s.artist })),
    ...addedSongs.map((s) => ({ title: s.title, artist: s.artist })),
  ];

  // Related = trending minus self, max 4
  const related = trending.filter((p) => p.id !== id).slice(0, 4);

  // Aggregate duration
  const totalSeconds = songs.reduce((acc, s) => acc + s.duration, 0);
  const totalMin = Math.floor(totalSeconds / 60);

  // ── Loading ────────────────────────────────────────────────────────────────
  if (isLoading) return <DetailSkeleton />;

  // ── Not found ──────────────────────────────────────────────────────────────
  if (!playlist) {
    return (
      <div
        className="flex flex-col items-center justify-center gap-4 py-24 text-center px-6"
        data-ocid="playlist-not-found"
      >
        <Music2 className="h-14 w-14 text-muted-foreground/40" />
        <h2 className="font-display text-xl font-semibold text-foreground">
          Playlist not found
        </h2>
        <p className="text-muted-foreground text-sm max-w-xs">
          This playlist may have been removed or made private.
        </p>
        <Button onClick={() => navigate({ to: "/" })} variant="outline">
          Back to Home
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col" data-ocid="playlist-detail">
      {/* ── Hero image ──────────────────────────────────────────────────────── */}
      <div className="relative w-full overflow-hidden" style={{ height: 320 }}>
        {playlist.coverUrl ? (
          <img
            src={playlist.coverUrl}
            alt={playlist.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-muted">
            <Music2 className="h-24 w-24 text-muted-foreground/30" />
          </div>
        )}

        {/* Gradient fade into background */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-transparent" />

        {/* Back button */}
        <button
          type="button"
          onClick={() => navigate({ to: "/" })}
          className="absolute top-4 left-4 flex items-center gap-2 bg-background/70 backdrop-blur-sm border border-border rounded-full px-3 py-1.5 text-sm text-foreground hover:bg-card transition-smooth"
          aria-label="Go back"
          data-ocid="back-btn"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        {/* Owner controls */}
        {isOwner && (
          <div className="absolute top-4 right-4 flex gap-2">
            <Button
              size="sm"
              variant="secondary"
              className="gap-1.5 backdrop-blur-sm bg-background/70 border border-border hover:bg-card"
              onClick={() => navigate({ to: "/create" })}
              data-ocid="edit-playlist-btn"
            >
              <Edit2 className="h-3.5 w-3.5" />
              Edit
            </Button>
            <Button
              size="sm"
              variant="destructive"
              className="gap-1.5"
              onClick={handleDelete}
              data-ocid="delete-playlist-btn"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete
            </Button>
          </div>
        )}

        {/* Title anchored to hero bottom */}
        <div className="absolute bottom-0 left-0 right-0 px-6 pb-5 pointer-events-none">
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="font-display text-2xl md:text-4xl font-bold text-foreground leading-tight drop-shadow-sm"
          >
            {playlist.title}
          </motion.h1>
        </div>
      </div>

      {/* ── Metadata block ──────────────────────────────────────────────────── */}
      <div className="bg-background px-6 py-5 flex flex-col gap-4">
        {/* Description */}
        {playlist.description && (
          <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
            {playlist.description}
          </p>
        )}

        {/* Quick stats */}
        <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Music2 className="h-3.5 w-3.5" />
            {playlist.songCount} songs
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            {totalMin} min
          </span>
          <span>{formatCount(playlist.viewCount)} plays</span>
          {playlist.collaborationEnabled && (
            <Badge variant="secondary" className="gap-1 text-xs">
              <Users className="h-3 w-3" />
              Collaborative
            </Badge>
          )}
        </div>

        {/* Creator row */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            className="flex items-center gap-3 group"
            onClick={() => navigate({ to: `/profile/${playlist.creator.id}` })}
            aria-label={`View ${playlist.creator.displayName}'s profile`}
            data-ocid="creator-link"
          >
            <UserAvatar
              displayName={playlist.creator.displayName}
              avatarUrl={playlist.creator.avatarUrl}
              size="lg"
            />
            <div className="text-left">
              <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors leading-tight">
                {playlist.creator.displayName}
              </p>
              <p className="text-xs text-muted-foreground">
                {formatCount(playlist.creator.followerCount)} followers
              </p>
            </div>
          </button>

          {!isOwner && (
            <Button
              size="sm"
              variant={followed ? "secondary" : "default"}
              className="rounded-full gap-1.5 ml-1"
              onClick={handleFollow}
              data-ocid="follow-btn"
            >
              {followed ? (
                <>
                  <UserCheck className="h-3.5 w-3.5" />
                  Following
                </>
              ) : (
                <>
                  <UserPlus className="h-3.5 w-3.5" />
                  Follow
                </>
              )}
            </Button>
          )}
        </div>

        {/* Engagement bar */}
        <div>
          <EngagementBar
            playlistId={playlist.id}
            likeCount={liked ? playlist.likeCount + 1 : playlist.likeCount}
            saveCount={saved ? playlist.saveCount + 1 : playlist.saveCount}
            viewCount={playlist.viewCount}
            isLiked={liked}
            isSaved={saved}
            onLike={handleLike}
            onSave={handleSave}
          />
        </div>
      </div>

      <Separator />

      {/* ── Track list ──────────────────────────────────────────────────────── */}
      <div className="bg-background px-6 py-5">
        <div className="flex items-center gap-4 px-2 mb-2 text-xs text-muted-foreground uppercase tracking-wider">
          <span className="w-5">#</span>
          <span className="w-10" />
          <span className="flex-1">Title</span>
          <span className="hidden md:block w-[160px]">Album</span>
          <Clock className="h-3.5 w-3.5 shrink-0" />
        </div>

        <Separator className="mb-3" />

        {songsLoading ? (
          <div className="space-y-1">
            {["ta", "tb", "tc", "td", "te"].map((k) => (
              <div key={k} className="flex items-center gap-4 py-2.5 px-2">
                <Skeleton className="h-4 w-5" />
                <Skeleton className="h-10 w-10 rounded" />
                <div className="flex-1 space-y-1.5">
                  <Skeleton className="h-4 w-48" />
                  <Skeleton className="h-3 w-32" />
                </div>
                <Skeleton className="h-4 w-10" />
              </div>
            ))}
          </div>
        ) : songs.length === 0 && addedSongs.length === 0 ? (
          <div
            className="flex flex-col items-center gap-3 py-12 text-center"
            data-ocid="songs-empty"
          >
            <Music2 className="h-10 w-10 text-muted-foreground/30" />
            <p className="text-sm text-muted-foreground">
              No tracks in this playlist yet.
            </p>
          </div>
        ) : (
          <div className="flex flex-col pb-4" data-ocid="songs-list">
            {songs.map((song, i) => (
              <TrackRow key={song.id} song={song} index={i} />
            ))}
            {/* Newly added in this session */}
            {addedSongs.map((result, i) => (
              <motion.div
                key={`added-${result.title}-${i}`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-4 px-2 py-2.5 rounded-lg hover:bg-card/60 transition-smooth"
              >
                <span className="w-5 text-center text-sm text-muted-foreground font-mono shrink-0">
                  {songs.length + i + 1}
                </span>
                <div className="h-10 w-10 rounded shrink-0 overflow-hidden bg-muted flex items-center justify-center">
                  <Music2 className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {result.title}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {result.artist}
                  </p>
                </div>
                <span className="text-xs text-muted-foreground font-mono shrink-0">
                  {result.duration}
                </span>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* ── Add songs (owners and collaborators) ────────────────────────────── */}
      {canEdit && (
        <div className="bg-muted/20 px-6 py-5 border-t border-border">
          <h2 className="mb-3 font-display text-sm font-semibold text-foreground flex items-center gap-2">
            <Music2 className="h-4 w-4 text-primary" />
            Add Songs
          </h2>
          <SongSearchPicker
            existingSongs={existingForSearch}
            onAdd={handleAddSong}
            placeholder="Search and add songs..."
          />
        </div>
      )}

      {/* ── Collaborators section (owner only) ──────────────────────────────── */}
      {isOwner && (
        <div className="bg-muted/20 px-6 py-5 border-t border-border">
          <CollaboratorsSection
            playlistId={id}
            initialCollabEnabled={playlist.collaborationEnabled}
          />
        </div>
      )}

      <Separator />

      {/* ── Related playlists ───────────────────────────────────────────────── */}
      {related.length > 0 && (
        <div className="bg-muted/30 px-6 py-6">
          <h2 className="font-display text-base font-semibold text-foreground mb-4">
            More from Trending
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {related.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.3 }}
              >
                <PlaylistCard playlist={p} />
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
