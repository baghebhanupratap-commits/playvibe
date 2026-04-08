import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate, useSearch } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Clock,
  Globe,
  GripVertical,
  ImageIcon,
  Lock,
  Music,
  Plus,
  Users,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { SongSearchPicker } from "../components/SongSearchPicker";
import {
  useCreatePlaylist,
  usePlaylist,
  useUpdatePlaylist,
} from "../hooks/useQueries";
import type { SongResult } from "../types";

// ─── Types ──────────────────────────────────────────────────────────────────

interface SongDraft {
  id: string;
  title: string;
  artist: string;
  duration: string; // "mm:ss"
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function parseDuration(value: string): number {
  const parts = value.split(":");
  if (parts.length === 2) {
    const m = Number.parseInt(parts[0] ?? "0", 10);
    const s = Number.parseInt(parts[1] ?? "0", 10);
    if (!Number.isNaN(m) && !Number.isNaN(s)) return m * 60 + s;
  }
  const n = Number.parseInt(value, 10);
  return Number.isNaN(n) ? 0 : n;
}

function formatDurationDisplay(secs: number): string {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function makeSongId(): string {
  return `draft_${Math.random().toString(36).slice(2, 9)}`;
}

// ─── Cover Preview ───────────────────────────────────────────────────────────

function CoverPreviewImg({ url }: { url: string }) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  return (
    <>
      {!loaded && !errored && (
        <div className="flex h-full w-full items-center justify-center">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        </div>
      )}
      {errored && (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-destructive">
          <ImageIcon className="h-8 w-8 opacity-60" />
          <span className="text-xs">Invalid URL</span>
        </div>
      )}
      <img
        src={url}
        alt="Cover preview"
        onLoad={() => setLoaded(true)}
        onError={() => setErrored(true)}
        className={`h-full w-full object-cover transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0 absolute"}`}
      />
    </>
  );
}

function CoverPreview({ url }: { url: string }) {
  if (!url.trim()) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted-foreground">
        <ImageIcon className="h-10 w-10 opacity-40" />
        <span className="text-xs">Image preview</span>
      </div>
    );
  }
  return <CoverPreviewImg key={url} url={url} />;
}

// ─── Song Row ─────────────────────────────────────────────────────────────────

interface SongRowProps {
  song: SongDraft;
  index: number;
  total: number;
  onChange: (id: string, field: keyof SongDraft, value: string) => void;
  onRemove: (id: string) => void;
  onMove: (id: string, direction: "up" | "down") => void;
  hasError: boolean;
}

function SongRow({
  song,
  index,
  total,
  onChange,
  onRemove,
  onMove,
  hasError,
}: SongRowProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.22 }}
      data-ocid={`song-row-${song.id}`}
      className={`rounded-xl border bg-card p-4 transition-smooth ${hasError ? "border-destructive/60" : "border-border"}`}
    >
      {/* Header row */}
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <GripVertical className="h-4 w-4 text-muted-foreground/40" />
          <span className="font-mono text-xs text-muted-foreground">
            #{index + 1}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            disabled={index === 0}
            onClick={() => onMove(song.id, "up")}
            data-ocid={`song-move-up-${song.id}`}
            aria-label="Move up"
          >
            <ChevronUp className="h-3.5 w-3.5" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            disabled={index === total - 1}
            onClick={() => onMove(song.id, "down")}
            data-ocid={`song-move-down-${song.id}`}
            aria-label="Move down"
          >
            <ChevronDown className="h-3.5 w-3.5" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-destructive hover:text-destructive"
            onClick={() => onRemove(song.id)}
            data-ocid={`song-remove-${song.id}`}
            aria-label="Remove song"
          >
            <X className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      {/* Fields */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_1fr_auto]">
        <div className="space-y-1">
          <Label className="text-xs text-muted-foreground">Title *</Label>
          <Input
            placeholder="Song title"
            value={song.title}
            onChange={(e) => onChange(song.id, "title", e.target.value)}
            className={`h-9 text-sm ${hasError && !song.title.trim() ? "border-destructive" : ""}`}
            data-ocid={`song-title-${song.id}`}
          />
        </div>
        <div className="space-y-1">
          <Label className="text-xs text-muted-foreground">Artist *</Label>
          <Input
            placeholder="Artist name"
            value={song.artist}
            onChange={(e) => onChange(song.id, "artist", e.target.value)}
            className={`h-9 text-sm ${hasError && !song.artist.trim() ? "border-destructive" : ""}`}
            data-ocid={`song-artist-${song.id}`}
          />
        </div>
        <div className="space-y-1">
          <Label className="text-xs text-muted-foreground">
            <Clock className="mr-1 inline h-3 w-3" />
            Duration
          </Label>
          <Input
            placeholder="3:45"
            value={song.duration}
            onChange={(e) => onChange(song.id, "duration", e.target.value)}
            className="h-9 w-full text-sm sm:w-24"
            data-ocid={`song-duration-${song.id}`}
          />
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function CreatePlaylist() {
  const navigate = useNavigate();
  const search = useSearch({ strict: false }) as { id?: string };
  const editId = search?.id as string | undefined;
  const isEditing = !!editId;

  const { data: existing, isLoading: loadingExisting } = usePlaylist(
    editId ?? "",
  );
  const createMutation = useCreatePlaylist();
  const updateMutation = useUpdatePlaylist();

  // ─── Form state ────────────────────────────────────────────────────────
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [coverUrl, setCoverUrl] = useState("");
  const [isPublic, setIsPublic] = useState(true);
  const [collaborationEnabled, setCollaborationEnabled] = useState(false);
  const [songs, setSongs] = useState<SongDraft[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [prefilled, setPrefilled] = useState(false);

  // Debounced preview URL
  const [previewUrl, setPreviewUrl] = useState("");
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => setPreviewUrl(coverUrl), 600);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [coverUrl]);

  // Pre-fill for edit mode
  useEffect(() => {
    if (isEditing && existing && !prefilled) {
      setTitle(existing.title);
      setDescription(existing.description);
      setCoverUrl(existing.coverUrl);
      setIsPublic(existing.isPublic);
      setCollaborationEnabled(existing.collaborationEnabled ?? false);
      setPrefilled(true);
    }
  }, [isEditing, existing, prefilled]);

  // ─── Song handlers ─────────────────────────────────────────────────────
  const addSong = useCallback(() => {
    setSongs((prev) => [
      ...prev,
      { id: makeSongId(), title: "", artist: "", duration: "" },
    ]);
  }, []);

  const addSongFromSearch = useCallback((result: SongResult) => {
    const key = `${result.title.toLowerCase()}__${result.artist.toLowerCase()}`;
    setSongs((prev) => {
      const exists = prev.some(
        (s) => `${s.title.toLowerCase()}__${s.artist.toLowerCase()}` === key,
      );
      if (exists) {
        toast.warning("Song already in playlist", {
          description: `"${result.title}" by ${result.artist} is already queued.`,
        });
        return prev;
      }
      return [
        ...prev,
        {
          id: makeSongId(),
          title: result.title,
          artist: result.artist,
          duration: result.duration,
        },
      ];
    });
  }, []);

  const updateSong = useCallback(
    (id: string, field: keyof SongDraft, value: string) => {
      setSongs((prev) =>
        prev.map((s) => (s.id === id ? { ...s, [field]: value } : s)),
      );
    },
    [],
  );

  const removeSong = useCallback((id: string) => {
    setSongs((prev) => prev.filter((s) => s.id !== id));
  }, []);

  const moveSong = useCallback((id: string, direction: "up" | "down") => {
    setSongs((prev) => {
      const idx = prev.findIndex((s) => s.id === id);
      if (idx < 0) return prev;
      const next = [...prev];
      const swapIdx = direction === "up" ? idx - 1 : idx + 1;
      if (swapIdx < 0 || swapIdx >= next.length) return prev;
      [next[idx], next[swapIdx]] = [next[swapIdx]!, next[idx]!];
      return next;
    });
  }, []);

  // ─── Validation ────────────────────────────────────────────────────────
  const titleError = submitted && !title.trim();
  const songsError = submitted && songs.length === 0;
  const songFieldErrors = submitted
    ? new Set(
        songs
          .filter((s) => !s.title.trim() || !s.artist.trim())
          .map((s) => s.id),
      )
    : new Set<string>();

  // ─── Submit ────────────────────────────────────────────────────────────
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);

    if (!title.trim()) {
      toast.error("Playlist title is required");
      return;
    }
    if (songs.length === 0) {
      toast.error("Add at least one song to your playlist");
      return;
    }
    const invalidSong = songs.find((s) => !s.title.trim() || !s.artist.trim());
    if (invalidSong) {
      toast.error("All songs must have a title and artist");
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
            collaborationEnabled,
          },
        });
        toast.success("Playlist updated!");
        navigate({ to: `/playlist/${editId}` });
      } else {
        const result = await createMutation.mutateAsync({
          title: title.trim(),
          description: description.trim(),
          coverUrl: coverUrl.trim(),
          isPublic,
          collaborationEnabled,
        });
        toast.success("Playlist created!");
        const newId = result?.id ?? "new";
        navigate({ to: `/playlist/${newId}` });
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  }

  const isLoading = loadingExisting && isEditing;
  const isSaving = createMutation.isPending || updateMutation.isPending;
  const totalDuration = songs.reduce(
    (acc, s) => acc + parseDuration(s.duration),
    0,
  );

  // ─── Render ────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-background">
      {/* Sticky top bar */}
      <div className="sticky top-0 z-20 border-b border-border bg-card/90 backdrop-blur-md shadow-subtle">
        <div className="mx-auto flex max-w-3xl items-center gap-4 px-4 py-3 sm:px-6">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => navigate({ to: "/playlists" })}
            data-ocid="create-cancel"
            className="shrink-0"
            aria-label="Cancel and go back"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="min-w-0 flex-1">
            <h1 className="truncate font-display text-lg font-bold">
              {isEditing ? "Edit Playlist" : "New Playlist"}
            </h1>
            {isEditing && existing && (
              <p className="truncate text-xs text-muted-foreground">
                Editing: {existing.title}
              </p>
            )}
          </div>
          <Button
            type="submit"
            form="create-playlist-form"
            disabled={isSaving || isLoading}
            data-ocid="create-submit"
            className="shrink-0 gradient-primary font-semibold text-primary-foreground"
          >
            {isSaving ? (
              <span className="flex items-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                Saving…
              </span>
            ) : isEditing ? (
              "Save Changes"
            ) : (
              "Create"
            )}
          </Button>
        </div>
      </div>

      {isLoading ? (
        <div className="flex h-64 items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        </div>
      ) : (
        <form
          id="create-playlist-form"
          onSubmit={handleSubmit}
          className="mx-auto max-w-3xl space-y-8 px-4 py-8 sm:px-6"
        >
          {/* ── Playlist info card ── */}
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl border border-border bg-card p-6 shadow-card"
          >
            <h2 className="mb-5 font-display text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Playlist Info
            </h2>

            <div className="flex flex-col gap-6 sm:flex-row">
              {/* Cover preview box */}
              <div className="shrink-0">
                <div
                  className="relative h-36 w-36 overflow-hidden rounded-xl border-2 border-dashed border-border bg-muted/40 transition-smooth hover:border-primary/40"
                  data-ocid="cover-preview"
                >
                  <CoverPreview url={previewUrl} />
                </div>
              </div>

              {/* Text fields */}
              <div className="flex-1 space-y-4">
                <div className="space-y-1.5">
                  <Label
                    htmlFor="playlist-title"
                    className="text-sm font-medium"
                  >
                    Title <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="playlist-title"
                    placeholder="My awesome playlist"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className={
                      titleError
                        ? "border-destructive focus-visible:ring-destructive"
                        : ""
                    }
                    data-ocid="playlist-title"
                    maxLength={80}
                  />
                  <AnimatePresence>
                    {titleError && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="flex items-center gap-1 text-xs text-destructive"
                      >
                        <AlertCircle className="h-3 w-3" />
                        Title is required
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="playlist-desc"
                    className="text-sm font-medium"
                  >
                    Description
                  </Label>
                  <Textarea
                    id="playlist-desc"
                    placeholder="What's this playlist about?"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={2}
                    className="resize-none text-sm"
                    data-ocid="playlist-description"
                    maxLength={300}
                  />
                </div>
              </div>
            </div>

            <Separator className="my-5" />

            {/* Cover URL input */}
            <div className="space-y-1.5">
              <Label htmlFor="cover-url" className="text-sm font-medium">
                Cover Image URL
              </Label>
              <Input
                id="cover-url"
                placeholder="https://example.com/cover.jpg"
                value={coverUrl}
                onChange={(e) => setCoverUrl(e.target.value)}
                data-ocid="playlist-cover-url"
              />
              <p className="text-xs text-muted-foreground">
                Paste a direct image link — preview updates automatically
              </p>
            </div>

            <Separator className="my-5" />

            {/* Public toggle */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {isPublic ? (
                  <Globe className="h-4 w-4 text-primary" />
                ) : (
                  <Lock className="h-4 w-4 text-muted-foreground" />
                )}
                <div className="space-y-0.5">
                  <Label className="text-sm font-medium">
                    {isPublic ? "Public playlist" : "Private playlist"}
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    {isPublic
                      ? "Appears in the feed, can be liked and saved"
                      : "Only visible to you"}
                  </p>
                </div>
              </div>
              <Switch
                checked={isPublic}
                onCheckedChange={setIsPublic}
                data-ocid="playlist-public-toggle"
              />
            </div>

            <Separator className="my-5" />

            {/* Collaboration toggle */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Users
                  className={`h-4 w-4 ${collaborationEnabled ? "text-primary" : "text-muted-foreground"}`}
                />
                <div className="space-y-0.5">
                  <Label className="text-sm font-medium">
                    Allow Collaboration
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    {collaborationEnabled
                      ? "Others with the invite link can add songs"
                      : "Only you can edit this playlist"}
                  </p>
                </div>
              </div>
              <Switch
                checked={collaborationEnabled}
                onCheckedChange={setCollaborationEnabled}
                data-ocid="playlist-collab-toggle"
              />
            </div>
          </motion.section>

          {/* ── Songs section ── */}
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.08 }}
          >
            {/* Section header */}
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Music className="h-5 w-5 text-primary" />
                <h2 className="font-display text-base font-bold">Songs</h2>
                {songs.length > 0 && (
                  <Badge variant="secondary" className="text-xs">
                    {songs.length} • {formatDurationDisplay(totalDuration)}
                  </Badge>
                )}
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addSong}
                data-ocid="add-song-btn"
                className="gap-1.5 font-medium"
              >
                <Plus className="h-4 w-4" />
                Add Manually
              </Button>
            </div>

            {/* Song search picker */}
            <div className="mb-4">
              <SongSearchPicker
                existingSongs={songs}
                onAdd={addSongFromSearch}
              />
            </div>

            {/* Songs validation error */}
            <AnimatePresence>
              {songsError && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mb-4 flex items-center gap-2 rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
                  data-ocid="songs-error"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  Add at least one song to create a playlist
                </motion.div>
              )}
            </AnimatePresence>

            {/* Song list */}
            <div className="space-y-3">
              <AnimatePresence mode="popLayout">
                {songs.map((song, index) => (
                  <SongRow
                    key={song.id}
                    song={song}
                    index={index}
                    total={songs.length}
                    onChange={updateSong}
                    onRemove={removeSong}
                    onMove={moveSong}
                    hasError={submitted && songFieldErrors.has(song.id)}
                  />
                ))}
              </AnimatePresence>

              {/* Empty state */}
              {songs.length === 0 && (
                <motion.button
                  type="button"
                  onClick={addSong}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  data-ocid="songs-empty-add"
                  className="flex w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-border bg-muted/20 py-14 text-muted-foreground transition-smooth hover:border-primary/40 hover:bg-muted/40 hover:text-foreground"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Music className="h-6 w-6 text-primary" />
                  </div>
                  <div className="space-y-1 text-center">
                    <p className="text-sm font-semibold">No songs yet</p>
                    <p className="text-xs">
                      Search above or click to add manually
                    </p>
                  </div>
                </motion.button>
              )}

              {/* Add more inline */}
              {songs.length > 0 && (
                <button
                  type="button"
                  onClick={addSong}
                  data-ocid="add-song-inline"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-border py-3 text-sm text-muted-foreground transition-smooth hover:border-primary/40 hover:text-foreground"
                >
                  <Plus className="h-4 w-4" />
                  Add another song manually
                </button>
              )}
            </div>
          </motion.section>

          {/* ── Bottom actions ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.15 }}
            className="flex items-center justify-between gap-4 pb-12"
          >
            <Button
              type="button"
              variant="ghost"
              onClick={() => navigate({ to: "/playlists" })}
              data-ocid="create-cancel-bottom"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSaving}
              data-ocid="create-submit-bottom"
              className="gradient-primary px-8 font-semibold text-primary-foreground"
            >
              {isSaving ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                  Saving…
                </span>
              ) : isEditing ? (
                "Save Changes"
              ) : (
                "Create Playlist"
              )}
            </Button>
          </motion.div>
        </form>
      )}
    </div>
  );
}
