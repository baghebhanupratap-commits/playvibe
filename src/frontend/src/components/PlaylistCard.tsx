import { cn } from "@/lib/utils";
import { useNavigate } from "@tanstack/react-router";
import { Music2 } from "lucide-react";
import type { FeedPlaylist } from "../types";
import { EngagementBar } from "./EngagementBar";
import { UserAvatar } from "./UserAvatar";

interface PlaylistCardProps {
  playlist: FeedPlaylist;
  onLike?: (id: string, liked: boolean) => void;
  onSave?: (id: string, saved: boolean) => void;
  variant?: "grid" | "list";
  className?: string;
}

function PlaylistCover({
  coverUrl,
  title,
  size,
}: { coverUrl: string; title: string; size: "sm" | "lg" }) {
  const sizeClass =
    size === "lg"
      ? "aspect-[4/3] w-full"
      : "h-14 w-14 shrink-0 rounded-lg overflow-hidden";
  if (coverUrl) {
    return (
      <img
        src={coverUrl}
        alt={title}
        className={cn(sizeClass, "object-cover")}
        loading="lazy"
      />
    );
  }
  return (
    <div className={cn(sizeClass, "bg-muted flex items-center justify-center")}>
      <Music2 className="h-6 w-6 text-muted-foreground" />
    </div>
  );
}

export function PlaylistCard({
  playlist,
  onLike,
  onSave,
  variant = "grid",
  className,
}: PlaylistCardProps) {
  const navigate = useNavigate();

  if (variant === "list") {
    return (
      <article
        className={cn(
          "group flex gap-3 rounded-lg p-3 bg-card border border-border hover:border-primary/30 transition-smooth",
          className,
        )}
        data-ocid="playlist-card-list"
      >
        <button
          type="button"
          className="shrink-0"
          onClick={() => navigate({ to: `/playlist/${playlist.id}` })}
          aria-label={`View ${playlist.title}`}
        >
          <PlaylistCover
            coverUrl={playlist.coverUrl}
            title={playlist.title}
            size="sm"
          />
        </button>
        <div className="flex-1 min-w-0 flex flex-col justify-between gap-1">
          <button
            type="button"
            className="text-left"
            onClick={() => navigate({ to: `/playlist/${playlist.id}` })}
          >
            <h3 className="font-display font-semibold text-sm text-card-foreground truncate group-hover:text-primary transition-colors">
              {playlist.title}
            </h3>
            <p className="text-xs text-muted-foreground truncate">
              {playlist.description}
            </p>
          </button>
          <div className="flex items-center justify-between">
            <button
              type="button"
              className="flex items-center gap-1.5"
              onClick={() =>
                navigate({ to: `/profile/${playlist.creator.id}` })
              }
              aria-label={`View ${playlist.creator.displayName}'s profile`}
            >
              <UserAvatar
                displayName={playlist.creator.displayName}
                avatarUrl={playlist.creator.avatarUrl}
                size="xs"
              />
              <span className="text-xs text-muted-foreground hover:text-primary transition-colors truncate">
                {playlist.creator.displayName}
              </span>
            </button>
            <EngagementBar
              playlistId={playlist.id}
              likeCount={playlist.likeCount}
              saveCount={playlist.saveCount}
              viewCount={playlist.viewCount}
              isLiked={playlist.isLiked}
              isSaved={playlist.isSaved}
              onLike={onLike}
              onSave={onSave}
              compact
            />
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={cn(
        "group flex flex-col rounded-xl bg-card border border-border overflow-hidden hover:border-primary/40 hover:shadow-elevated transition-smooth",
        className,
      )}
      data-ocid="playlist-card"
    >
      {/* Cover */}
      <button
        type="button"
        className="relative overflow-hidden text-left w-full"
        onClick={() => navigate({ to: `/playlist/${playlist.id}` })}
        aria-label={`View playlist: ${playlist.title}`}
      >
        <PlaylistCover
          coverUrl={playlist.coverUrl}
          title={playlist.title}
          size="lg"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />
        <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-sm rounded-md px-2 py-1 text-xs text-foreground font-medium">
          {playlist.songCount} songs
        </div>
      </button>

      {/* Content */}
      <div className="flex flex-col gap-2 p-3">
        <button
          type="button"
          className="text-left"
          onClick={() => navigate({ to: `/playlist/${playlist.id}` })}
        >
          <h3 className="font-display font-semibold text-card-foreground truncate group-hover:text-primary transition-colors leading-tight">
            {playlist.title}
          </h3>
          <p className="text-xs text-muted-foreground line-clamp-2 mt-0.5">
            {playlist.description}
          </p>
        </button>

        {/* Creator */}
        <button
          type="button"
          className="flex items-center gap-2 mt-0.5 text-left"
          onClick={() => navigate({ to: `/profile/${playlist.creator.id}` })}
          aria-label={`View ${playlist.creator.displayName}'s profile`}
        >
          <UserAvatar
            displayName={playlist.creator.displayName}
            avatarUrl={playlist.creator.avatarUrl}
            size="xs"
          />
          <span className="text-xs text-muted-foreground hover:text-primary transition-colors truncate">
            {playlist.creator.displayName}
          </span>
        </button>

        {/* Engagement */}
        <div className="border-t border-border pt-2 -mx-1">
          <EngagementBar
            playlistId={playlist.id}
            likeCount={playlist.likeCount}
            saveCount={playlist.saveCount}
            viewCount={playlist.viewCount}
            isLiked={playlist.isLiked}
            isSaved={playlist.isSaved}
            onLike={onLike}
            onSave={onSave}
          />
        </div>
      </div>
    </article>
  );
}
