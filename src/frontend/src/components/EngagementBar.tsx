import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Bookmark, Eye, Heart, Share2 } from "lucide-react";
import { toast } from "sonner";

interface EngagementBarProps {
  playlistId: string;
  likeCount: number;
  saveCount: number;
  viewCount: number;
  isLiked: boolean;
  isSaved: boolean;
  onLike?: (id: string, liked: boolean) => void;
  onSave?: (id: string, saved: boolean) => void;
  className?: string;
  compact?: boolean;
}

function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toString();
}

export function EngagementBar({
  playlistId,
  likeCount,
  saveCount,
  viewCount,
  isLiked,
  isSaved,
  onLike,
  onSave,
  className,
  compact,
}: EngagementBarProps) {
  function handleShare() {
    const url = `${window.location.origin}/playlist/${playlistId}`;
    navigator.clipboard.writeText(url).then(() => {
      toast.success("Link copied to clipboard!");
    });
  }

  return (
    <div
      className={cn("flex items-center gap-1", className)}
      data-ocid="engagement-bar"
    >
      {/* Like */}
      <Button
        variant="ghost"
        size={compact ? "sm" : "default"}
        className={cn(
          "gap-1.5 font-medium transition-smooth",
          isLiked
            ? "text-accent hover:text-accent/80"
            : "text-muted-foreground hover:text-accent",
        )}
        onClick={() => onLike?.(playlistId, !isLiked)}
        aria-label={isLiked ? "Unlike playlist" : "Like playlist"}
        data-ocid="like-btn"
      >
        <Heart className={cn("h-4 w-4", isLiked && "fill-current")} />
        {!compact && <span>{formatCount(likeCount)}</span>}
      </Button>

      {/* Save */}
      <Button
        variant="ghost"
        size={compact ? "sm" : "default"}
        className={cn(
          "gap-1.5 font-medium transition-smooth",
          isSaved
            ? "text-primary hover:text-primary/80"
            : "text-muted-foreground hover:text-primary",
        )}
        onClick={() => onSave?.(playlistId, !isSaved)}
        aria-label={isSaved ? "Unsave playlist" : "Save playlist"}
        data-ocid="save-btn"
      >
        <Bookmark className={cn("h-4 w-4", isSaved && "fill-current")} />
        {!compact && <span>{formatCount(saveCount)}</span>}
      </Button>

      {/* Views */}
      <div className="flex items-center gap-1.5 px-3 text-muted-foreground text-sm">
        <Eye className="h-4 w-4" />
        {!compact && <span>{formatCount(viewCount)}</span>}
      </div>

      {/* Share */}
      <Button
        variant="ghost"
        size={compact ? "sm" : "default"}
        className="gap-1.5 text-muted-foreground hover:text-foreground transition-smooth"
        onClick={handleShare}
        aria-label="Share playlist"
        data-ocid="share-btn"
      >
        <Share2 className="h-4 w-4" />
        {!compact && <span>Share</span>}
      </Button>
    </div>
  );
}
