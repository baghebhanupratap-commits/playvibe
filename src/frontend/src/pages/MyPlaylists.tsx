import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { ListMusic, Plus } from "lucide-react";
import { motion } from "motion/react";
import { EmptyState } from "../components/EmptyState";
import { LoadingSpinner } from "../components/LoadingSpinner";
import { PlaylistCard } from "../components/PlaylistCard";
import { useAuth } from "../hooks/use-auth";
import {
  useLikePlaylist,
  useSavePlaylist,
  useUserPlaylists,
} from "../hooks/useQueries";
import type { FeedPlaylist } from "../types";

export default function MyPlaylists() {
  const navigate = useNavigate();
  const { isAuthenticated, principalId } = useAuth();
  const { data: playlists, isLoading } = useUserPlaylists(principalId ?? "");
  const { mutate: likePlaylist } = useLikePlaylist();
  const { mutate: savePlaylist } = useSavePlaylist();

  // Convert Playlist[] to FeedPlaylist[] with defaults
  const feedPlaylists: FeedPlaylist[] = (playlists ?? []).map((p) => ({
    ...p,
    creator: {
      id: principalId ?? "",
      displayName: "You",
      bio: "",
      avatarUrl: "",
      followerCount: 0,
      followingCount: 0,
      playlistCount: playlists?.length ?? 0,
      createdAt: BigInt(Date.now()),
    },
    likeCount: 0,
    saveCount: 0,
    viewCount: 0,
    isLiked: false,
    isSaved: false,
    collaborationEnabled: false,
  }));

  return (
    <div
      className="flex flex-col gap-6 p-4 lg:p-6"
      data-ocid="my-playlists-page"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ListMusic className="h-5 w-5 text-primary" />
          <h1 className="font-display font-bold text-xl text-foreground">
            My Playlists
          </h1>
        </div>
        {isAuthenticated && (
          <Button
            size="sm"
            className="gap-1.5"
            onClick={() => navigate({ to: "/create" })}
            data-ocid="create-playlist-page-btn"
          >
            <Plus className="h-4 w-4" />
            New Playlist
          </Button>
        )}
      </div>

      {!isAuthenticated ? (
        <EmptyState
          icon={ListMusic}
          title="Sign in to view your playlists"
          description="Create and manage your music playlists after signing in."
          action={{ label: "Sign in", onClick: () => navigate({ to: "/" }) }}
        />
      ) : isLoading ? (
        <div className="flex h-[40vh] items-center justify-center">
          <LoadingSpinner size="lg" label="Loading playlists..." />
        </div>
      ) : feedPlaylists.length === 0 ? (
        <EmptyState
          icon={ListMusic}
          title="No playlists yet"
          description="Create your first playlist and share your sound with the world."
          action={{
            label: "Create Playlist",
            onClick: () => navigate({ to: "/create" }),
          }}
        />
      ) : (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"
          data-ocid="my-playlists-grid"
        >
          {feedPlaylists.map((playlist, i) => (
            <motion.div
              key={playlist.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: i * 0.06 }}
            >
              <PlaylistCard
                playlist={playlist}
                onLike={(id, liked) => likePlaylist({ id, liked })}
                onSave={(id, saved) => savePlaylist({ id, saved })}
              />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
