import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  CalendarDays,
  Edit2,
  Heart,
  ListMusic,
  Music2,
  UserPlus,
  UserX,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { EmptyState } from "../components/EmptyState";
import { PlaylistCard } from "../components/PlaylistCard";
import { UserAvatar } from "../components/UserAvatar";
import { MOCK_FEED, useFollowUser } from "../hooks/useQueries";
import type { FeedPlaylist, User } from "../types";

// ─── Mock profile catalogue ───────────────────────────────────────────────

type ProfileEntry = User & { isFollowing: boolean };

const MOCK_PROFILES: Record<string, ProfileEntry> = {
  u1: {
    id: "u1",
    displayName: "synthiomo",
    bio: "Crafting late-night electronic soundscapes. Music producer & vinyl collector from Berlin. 🎛️",
    avatarUrl: "",
    followerCount: 4200,
    followingCount: 310,
    playlistCount: 18,
    createdAt: BigInt(new Date("2022-03-15").getTime()),
    isFollowing: false,
  },
  u2: {
    id: "u2",
    displayName: "bornhzdert",
    bio: "Underground vibes only. Digging through crates since '09. Lagos → London 🇳🇬🇬🇧",
    avatarUrl: "",
    followerCount: 8900,
    followingCount: 520,
    playlistCount: 31,
    createdAt: BigInt(new Date("2021-07-22").getTime()),
    isFollowing: true,
  },
  u3: {
    id: "u3",
    displayName: "Michkamiomo",
    bio: "DJ & producer from Lagos. Playing stages worldwide. Afrobeats, Amapiano, House. 🎧",
    avatarUrl: "",
    followerCount: 12400,
    followingCount: 890,
    playlistCount: 47,
    createdAt: BigInt(new Date("2020-11-05").getTime()),
    isFollowing: false,
  },
  u4: {
    id: "u4",
    displayName: "wavekingz",
    bio: "Curating the best beats since 2020. Taste-maker. Music journalist for NME.",
    avatarUrl: "",
    followerCount: 6700,
    followingCount: 430,
    playlistCount: 24,
    createdAt: BigInt(new Date("2020-01-10").getTime()),
    isFollowing: false,
  },
  me: {
    id: "me",
    displayName: "You",
    bio: "My personal music collection. Finding new sounds daily. 🎵",
    avatarUrl: "",
    followerCount: 142,
    followingCount: 78,
    playlistCount: 5,
    createdAt: BigInt(new Date("2023-08-01").getTime()),
    isFollowing: false,
  },
};

// ─── Helpers ──────────────────────────────────────────────────────────────

function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}

function formatJoinDate(ts: bigint): string {
  return new Date(Number(ts)).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
}

function playlistsForUser(userId: string): FeedPlaylist[] {
  return MOCK_FEED.filter((p) => p.creator.id === userId);
}

function likedPlaylistsForUser(_userId: string): FeedPlaylist[] {
  return MOCK_FEED.filter((p) => p.isLiked).slice(0, 3);
}

// ─── Banner gradient map ───────────────────────────────────────────────────

const GRADIENT_STYLES: Record<string, { from: string; via: string }> = {
  u1: {
    from: "oklch(var(--color-primary) / 0.6)",
    via: "oklch(var(--color-accent) / 0.35)",
  },
  u2: { from: "oklch(0.42 0.14 55 / 0.8)", via: "oklch(0.52 0.12 75 / 0.5)" },
  u3: { from: "oklch(0.42 0.10 195 / 0.8)", via: "oklch(0.50 0.09 210 / 0.5)" },
  u4: { from: "oklch(0.42 0.18 340 / 0.8)", via: "oklch(0.48 0.15 0 / 0.5)" },
  me: {
    from: "oklch(var(--color-primary) / 0.5)",
    via: "oklch(var(--color-accent) / 0.3)",
  },
};

// ─── Stat Block ───────────────────────────────────────────────────────────

function StatBlock({
  value,
  label,
}: { value: string | number; label: string }) {
  return (
    <div className="flex flex-col items-center gap-0.5">
      <span className="font-display font-bold text-xl text-foreground leading-none">
        {typeof value === "number" ? formatNumber(value) : value}
      </span>
      <span className="text-xs text-muted-foreground uppercase tracking-wide">
        {label}
      </span>
    </div>
  );
}

// ─── Tab Button ───────────────────────────────────────────────────────────

function TabButton({
  icon,
  label,
  active,
  onClick,
  ocid,
}: {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
  ocid: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-ocid={ocid}
      className={[
        "flex items-center gap-2 px-5 py-3.5 text-sm font-medium border-b-2 -mb-px transition-smooth",
        active
          ? "border-primary text-foreground"
          : "border-transparent text-muted-foreground hover:text-foreground hover:border-border",
      ].join(" ")}
    >
      {icon}
      {label}
    </button>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────

export default function Profile() {
  const { id: userId } = useParams({ from: "/profile/$id" });
  const navigate = useNavigate();

  const isOwnProfile = userId === "me";
  const profile: ProfileEntry = MOCK_PROFILES[userId] ?? {
    ...MOCK_PROFILES.u1,
    id: userId,
  };

  const [following, setFollowing] = useState<boolean>(profile.isFollowing);
  const [activeTab, setActiveTab] = useState<"playlists" | "liked">(
    "playlists",
  );

  const followUser = useFollowUser();

  const playlists =
    activeTab === "playlists"
      ? playlistsForUser(userId)
      : likedPlaylistsForUser(userId);

  const gradientStyle = GRADIENT_STYLES[userId] ?? GRADIENT_STYLES.u1;

  function handleFollow() {
    const next = !following;
    setFollowing(next);
    followUser.mutate({ targetId: userId, follow: next });
  }

  return (
    <div className="min-h-screen bg-background" data-ocid="profile-page">
      {/* ── Banner ── */}
      <div
        className="h-36 sm:h-48"
        style={{
          background: `linear-gradient(135deg, ${gradientStyle.from}, ${gradientStyle.via}, transparent)`,
        }}
      />

      {/* ── Profile header ── */}
      <div className="relative px-4 sm:px-6 -mt-14 pb-0">
        <div className="max-w-3xl mx-auto">
          {/* Avatar + actions row */}
          <div className="flex items-end justify-between gap-3">
            <div className="ring-4 ring-background rounded-full shrink-0">
              <UserAvatar
                displayName={profile.displayName}
                avatarUrl={profile.avatarUrl}
                size="xl"
                className="h-24 w-24 text-2xl"
              />
            </div>

            <div className="flex items-center gap-2 pb-1">
              {isOwnProfile ? (
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-1.5"
                  onClick={() => navigate({ to: "/playlists" })}
                  data-ocid="edit-profile-btn"
                >
                  <Edit2 className="h-3.5 w-3.5" />
                  Edit Profile
                </Button>
              ) : (
                <Button
                  variant={following ? "outline" : "default"}
                  size="sm"
                  className="gap-1.5 min-w-[110px]"
                  onClick={handleFollow}
                  data-ocid="follow-btn"
                >
                  {following ? (
                    <>
                      <UserX className="h-3.5 w-3.5" />
                      Unfollow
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
          </div>

          {/* Name + bio */}
          <motion.div
            className="mt-3 space-y-1"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-display font-bold text-2xl text-foreground leading-tight">
                {profile.displayName}
              </h1>
              {isOwnProfile && (
                <Badge variant="secondary" className="text-xs">
                  You
                </Badge>
              )}
              {!isOwnProfile && profile.followerCount > 10000 && (
                <Badge variant="secondary" className="text-xs gap-1">
                  <span className="text-accent">✦</span> Popular
                </Badge>
              )}
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed max-w-lg">
              {profile.bio || "No bio yet."}
            </p>

            <div className="flex items-center gap-1.5 text-xs text-muted-foreground pt-0.5">
              <CalendarDays className="h-3.5 w-3.5 shrink-0" />
              <span>Joined {formatJoinDate(profile.createdAt)}</span>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="flex items-center gap-6 mt-5 pt-4 border-t border-border"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.12 }}
          >
            <StatBlock value={profile.followerCount} label="Followers" />
            <Separator orientation="vertical" className="h-8 self-center" />
            <StatBlock value={profile.followingCount} label="Following" />
            <Separator orientation="vertical" className="h-8 self-center" />
            <StatBlock value={profile.playlistCount} label="Playlists" />
          </motion.div>
        </div>
      </div>

      {/* ── Tab bar ── */}
      <div className="sticky top-0 z-10 mt-5 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 flex">
          <TabButton
            icon={<ListMusic className="h-4 w-4" />}
            label="Playlists"
            active={activeTab === "playlists"}
            onClick={() => setActiveTab("playlists")}
            ocid="tab-playlists"
          />
          <TabButton
            icon={<Heart className="h-4 w-4" />}
            label="Liked"
            active={activeTab === "liked"}
            onClick={() => setActiveTab("liked")}
            ocid="tab-liked"
          />
        </div>
      </div>

      {/* ── Playlist grid ── */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
        {/* Own-profile hint for private playlists */}
        {isOwnProfile && activeTab === "playlists" && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 flex items-center gap-2 rounded-lg bg-muted/50 border border-border px-4 py-3 text-sm text-muted-foreground"
            data-ocid="private-hint"
          >
            <Music2 className="h-4 w-4 shrink-0 text-primary" />
            <span>Your private playlists are visible only to you.</span>
          </motion.div>
        )}

        {playlists.length === 0 ? (
          <EmptyState
            icon={activeTab === "playlists" ? ListMusic : Heart}
            title={
              activeTab === "playlists"
                ? isOwnProfile
                  ? "No playlists yet"
                  : `${profile.displayName} hasn't posted yet`
                : isOwnProfile
                  ? "No liked playlists yet"
                  : `${profile.displayName} hasn't liked anything yet`
            }
            description={
              isOwnProfile && activeTab === "playlists"
                ? "Create your first playlist and share your sound with the world."
                : undefined
            }
            action={
              isOwnProfile && activeTab === "playlists"
                ? {
                    label: "Create Playlist",
                    onClick: () => navigate({ to: "/create" }),
                  }
                : undefined
            }
          />
        ) : (
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.07 } },
            }}
            data-ocid="profile-playlists-grid"
          >
            {playlists.map((playlist, i) => (
              <motion.div
                key={playlist.id}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.28, delay: i * 0.05 }}
                data-ocid={`profile-playlist-${playlist.id}`}
              >
                <PlaylistCard playlist={playlist} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
