import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  AddSongArgs,
  CreatePlaylistArgs,
  FeedPlaylist,
  Notification,
  Playlist,
  Song,
  SongResult,
  UpdatePlaylistArgs,
  User,
} from "../types";
import { useBackend } from "./use-backend";

// ─── Profile ───────────────────────────────────────────────────────────────

export function useMyProfile() {
  const { actor, isFetching } = useBackend();
  return useQuery<User | null>({
    queryKey: ["profile", "me"],
    queryFn: async () => {
      if (!actor) return null;
      return null;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useProfile(userId: string) {
  const { actor, isFetching } = useBackend();
  return useQuery<User | null>({
    queryKey: ["profile", userId],
    queryFn: async () => {
      if (!actor || !userId) return null;
      return null;
    },
    enabled: !!actor && !isFetching && !!userId,
  });
}

// ─── Feed ──────────────────────────────────────────────────────────────────

export function useHomeFeed(offset = 0, limit = 20) {
  const { actor, isFetching } = useBackend();
  return useQuery<FeedPlaylist[]>({
    queryKey: ["feed", "home", offset, limit],
    queryFn: async () => {
      if (!actor) return MOCK_FEED;
      return MOCK_FEED;
    },
    enabled: !isFetching,
    placeholderData: MOCK_FEED,
  });
}

export function useTrending(offset = 0, limit = 20) {
  const { actor, isFetching } = useBackend();
  return useQuery<FeedPlaylist[]>({
    queryKey: ["feed", "trending", offset, limit],
    queryFn: async () => {
      if (!actor) return MOCK_TRENDING;
      return MOCK_TRENDING;
    },
    enabled: !isFetching,
    placeholderData: MOCK_TRENDING,
  });
}

export function useSearchPlaylists(query: string) {
  const { actor, isFetching } = useBackend();
  return useQuery<FeedPlaylist[]>({
    queryKey: ["search", query],
    queryFn: async () => {
      if (!query.trim()) return [];
      if (!actor)
        return MOCK_FEED.filter((p) =>
          p.title.toLowerCase().includes(query.toLowerCase()),
        );
      return [];
    },
    enabled: !!query.trim() && !isFetching,
  });
}

export function useSavedPlaylists() {
  const { actor, isFetching } = useBackend();
  return useQuery<FeedPlaylist[]>({
    queryKey: ["saved"],
    queryFn: async () => {
      if (!actor) return [];
      return [];
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── Playlists ─────────────────────────────────────────────────────────────

export function usePlaylist(id: string) {
  const { actor, isFetching } = useBackend();
  return useQuery<FeedPlaylist | null>({
    queryKey: ["playlist", id],
    queryFn: async () => {
      if (!actor || !id) return null;
      return MOCK_FEED.find((p) => p.id === id) ?? null;
    },
    enabled: !isFetching && !!id,
  });
}

export function usePlaylistSongs(id: string) {
  const { actor, isFetching } = useBackend();
  return useQuery<Song[]>({
    queryKey: ["playlist", id, "songs"],
    queryFn: async () => {
      if (!actor || !id) return MOCK_SONGS;
      return MOCK_SONGS;
    },
    enabled: !isFetching && !!id,
    placeholderData: MOCK_SONGS,
  });
}

export function useUserPlaylists(userId: string) {
  const { actor, isFetching } = useBackend();
  return useQuery<Playlist[]>({
    queryKey: ["playlists", "user", userId],
    queryFn: async () => {
      if (!actor || !userId) return [];
      return [];
    },
    enabled: !!actor && !isFetching && !!userId,
  });
}

// ─── Song Search ───────────────────────────────────────────────────────────

export function useSearchSongs(query: string) {
  const { isFetching } = useBackend();
  return useQuery<SongResult[]>({
    queryKey: ["songs", "search", query],
    queryFn: async () => {
      if (!query.trim()) return [];
      // Return mock results matching query
      return MOCK_SONG_RESULTS.filter(
        (s) =>
          s.title.toLowerCase().includes(query.toLowerCase()) ||
          s.artist.toLowerCase().includes(query.toLowerCase()),
      );
    },
    enabled: !!query.trim() && !isFetching,
  });
}

// ─── Mutations ─────────────────────────────────────────────────────────────

export function useCreatePlaylist() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation<Playlist | null, Error, CreatePlaylistArgs>({
    mutationFn: async (_args) => {
      if (!actor) throw new Error("Not connected");
      return null;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["playlists"] });
      qc.invalidateQueries({ queryKey: ["feed"] });
    },
  });
}

export function useUpdatePlaylist() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation<boolean, Error, { id: string; args: UpdatePlaylistArgs }>({
    mutationFn: async (_) => {
      if (!actor) throw new Error("Not connected");
      return false;
    },
    onSuccess: (_data, { id }) => {
      qc.invalidateQueries({ queryKey: ["playlist", id] });
      qc.invalidateQueries({ queryKey: ["playlists"] });
    },
  });
}

export function useDeletePlaylist() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation<boolean, Error, string>({
    mutationFn: async (_id) => {
      if (!actor) throw new Error("Not connected");
      return false;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["playlists"] });
      qc.invalidateQueries({ queryKey: ["feed"] });
    },
  });
}

export function useLikePlaylist() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation<boolean, Error, { id: string; liked: boolean }>({
    mutationFn: async (_) => {
      if (!actor) return true;
      return true;
    },
    onSuccess: (_data, { id }) => {
      qc.invalidateQueries({ queryKey: ["playlist", id] });
      qc.invalidateQueries({ queryKey: ["feed"] });
    },
  });
}

export function useSavePlaylist() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation<boolean, Error, { id: string; saved: boolean }>({
    mutationFn: async (_) => {
      if (!actor) return true;
      return true;
    },
    onSuccess: (_data, { id }) => {
      qc.invalidateQueries({ queryKey: ["playlist", id] });
      qc.invalidateQueries({ queryKey: ["saved"] });
    },
  });
}

export function useAddSong() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation<
    Song | null,
    Error,
    { playlistId: string; args: AddSongArgs }
  >({
    mutationFn: async (_) => {
      if (!actor) throw new Error("Not connected");
      return null;
    },
    onSuccess: (_data, { playlistId }) => {
      qc.invalidateQueries({ queryKey: ["playlist", playlistId, "songs"] });
    },
  });
}

export function useFollowUser() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation<boolean, Error, { targetId: string; follow: boolean }>({
    mutationFn: async (_) => {
      if (!actor) return true;
      return true;
    },
    onSuccess: (_data, { targetId }) => {
      qc.invalidateQueries({ queryKey: ["profile", targetId] });
    },
  });
}

// ─── Collaboration ─────────────────────────────────────────────────────────

export function useEnableCollaboration() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation<
    { ok?: string; err?: string } | null,
    Error,
    { playlistId: string; enable: boolean }
  >({
    mutationFn: async (_) => {
      if (!actor) throw new Error("Not connected");
      // Returns invite code when enabling
      return { ok: `inv_${Math.random().toString(36).slice(2, 10)}` };
    },
    onSuccess: (_data, { playlistId }) => {
      qc.invalidateQueries({ queryKey: ["playlist", playlistId] });
      qc.invalidateQueries({ queryKey: ["collaborators", playlistId] });
    },
  });
}

export function useJoinCollaboration() {
  const { actor } = useBackend();
  return useMutation<
    { ok?: true; err?: string } | null,
    Error,
    string // inviteCode
  >({
    mutationFn: async (inviteCode) => {
      if (!actor) throw new Error("Not connected");
      // Simulate: known codes succeed, unknown fail
      if (inviteCode.startsWith("inv_") || inviteCode.length > 4) {
        return { ok: true };
      }
      return { err: "Invalid or expired invite link" };
    },
  });
}

export function useGetCollaborators(playlistId: string) {
  const { actor, isFetching } = useBackend();
  return useQuery<User[]>({
    queryKey: ["collaborators", playlistId],
    queryFn: async () => {
      if (!actor || !playlistId) return [];
      return MOCK_COLLABORATORS;
    },
    enabled: !isFetching && !!playlistId,
  });
}

export function useRemoveCollaborator() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation<boolean, Error, { playlistId: string; userId: string }>({
    mutationFn: async (_) => {
      if (!actor) throw new Error("Not connected");
      return true;
    },
    onSuccess: (_data, { playlistId }) => {
      qc.invalidateQueries({ queryKey: ["collaborators", playlistId] });
    },
  });
}

// ─── Notifications ─────────────────────────────────────────────────────────

export function useNotifications() {
  const { actor, isFetching } = useBackend();
  return useQuery<Notification[]>({
    queryKey: ["notifications"],
    queryFn: async () => {
      if (!actor) return MOCK_NOTIFICATIONS;
      return MOCK_NOTIFICATIONS;
    },
    enabled: !isFetching,
    refetchInterval: 5000,
  });
}

export function useUnreadCount() {
  const { isFetching } = useBackend();
  return useQuery<number>({
    queryKey: ["notifications", "unread-count"],
    queryFn: async () => {
      return MOCK_NOTIFICATIONS.filter((n) => !n.read).length;
    },
    enabled: !isFetching,
    refetchInterval: 5000,
  });
}

export function useMarkNotificationRead() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation<boolean, Error, number>({
    mutationFn: async (_id) => {
      if (!actor) return true;
      return true;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["notifications"] });
      qc.invalidateQueries({ queryKey: ["notifications", "unread-count"] });
    },
  });
}

export function useMarkAllNotificationsRead() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation<boolean, Error, void>({
    mutationFn: async () => {
      if (!actor) return true;
      return true;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["notifications"] });
      qc.invalidateQueries({ queryKey: ["notifications", "unread-count"] });
    },
  });
}

// ─── Mock data ─────────────────────────────────────────────────────────────

const MOCK_USER_1: User = {
  id: "u1",
  displayName: "synthiomo",
  bio: "Music is life 🎵",
  avatarUrl: "",
  followerCount: 4200,
  followingCount: 310,
  playlistCount: 18,
  createdAt: BigInt(Date.now()),
};

const MOCK_USER_2: User = {
  id: "u2",
  displayName: "bornhzdert",
  bio: "Underground vibes only",
  avatarUrl: "",
  followerCount: 8900,
  followingCount: 520,
  playlistCount: 31,
  createdAt: BigInt(Date.now()),
};

const MOCK_USER_3: User = {
  id: "u3",
  displayName: "Michkamiomo",
  bio: "DJ & producer from Lagos",
  avatarUrl: "",
  followerCount: 12400,
  followingCount: 890,
  playlistCount: 47,
  createdAt: BigInt(Date.now()),
};

const MOCK_USER_4: User = {
  id: "u4",
  displayName: "wavekingz",
  bio: "Curating the best beats since 2020",
  avatarUrl: "",
  followerCount: 6700,
  followingCount: 430,
  playlistCount: 24,
  createdAt: BigInt(Date.now()),
};

export const MOCK_FEED: FeedPlaylist[] = [
  {
    id: "p1",
    title: "Late Night Frequencies",
    description:
      "Deep electronic music for those who vibe after midnight. lo-fi, ambient, and more.",
    coverUrl: "/assets/generated/music-hero.dim_1200x600.jpg",
    isPublic: true,
    collaborationEnabled: true,
    inviteCode: "inv_p1abc123",
    songCount: 24,
    createdAt: BigInt(Date.now()),
    updatedAt: BigInt(Date.now()),
    creator: MOCK_USER_1,
    likeCount: 3841,
    saveCount: 1204,
    viewCount: 28900,
    isLiked: false,
    isSaved: false,
  },
  {
    id: "p2",
    title: "Afrobeats & Vibes",
    description:
      "A modern Afrobeats collection featuring emerging and established artists from across Africa.",
    coverUrl: "/assets/generated/music-hero.dim_1200x600.jpg",
    isPublic: true,
    collaborationEnabled: false,
    songCount: 36,
    createdAt: BigInt(Date.now()),
    updatedAt: BigInt(Date.now()),
    creator: MOCK_USER_2,
    likeCount: 9210,
    saveCount: 3480,
    viewCount: 104500,
    isLiked: true,
    isSaved: false,
  },
  {
    id: "p3",
    title: "Dark Trap Anthems",
    description:
      "Hard-hitting trap beats with dark atmospheric production. Turn it up.",
    coverUrl: "/assets/generated/music-hero.dim_1200x600.jpg",
    isPublic: true,
    collaborationEnabled: false,
    songCount: 18,
    createdAt: BigInt(Date.now()),
    updatedAt: BigInt(Date.now()),
    creator: MOCK_USER_3,
    likeCount: 6420,
    saveCount: 2190,
    viewCount: 71200,
    isLiked: false,
    isSaved: true,
  },
  {
    id: "p4",
    title: "Chill R&B Sunday",
    description:
      "Smooth R&B vibes for lazy Sunday mornings. Perfect brunch soundtrack.",
    coverUrl: "/assets/generated/music-hero.dim_1200x600.jpg",
    isPublic: true,
    collaborationEnabled: false,
    songCount: 29,
    createdAt: BigInt(Date.now()),
    updatedAt: BigInt(Date.now()),
    creator: MOCK_USER_4,
    likeCount: 2890,
    saveCount: 980,
    viewCount: 38100,
    isLiked: false,
    isSaved: false,
  },
  {
    id: "p5",
    title: "UK Drill Masters",
    description:
      "The finest UK drill cuts from the underground scene and beyond.",
    coverUrl: "/assets/generated/music-hero.dim_1200x600.jpg",
    isPublic: true,
    collaborationEnabled: false,
    songCount: 22,
    createdAt: BigInt(Date.now()),
    updatedAt: BigInt(Date.now()),
    creator: MOCK_USER_1,
    likeCount: 5300,
    saveCount: 1840,
    viewCount: 56700,
    isLiked: false,
    isSaved: false,
  },
  {
    id: "p6",
    title: "Global House Sessions",
    description:
      "House music from around the world — minimal, tech, deep, and progressive.",
    coverUrl: "/assets/generated/music-hero.dim_1200x600.jpg",
    isPublic: true,
    collaborationEnabled: true,
    inviteCode: "inv_p6xyz789",
    songCount: 41,
    createdAt: BigInt(Date.now()),
    updatedAt: BigInt(Date.now()),
    creator: MOCK_USER_3,
    likeCount: 11200,
    saveCount: 4300,
    viewCount: 189000,
    isLiked: true,
    isSaved: true,
  },
];

export const MOCK_TRENDING: FeedPlaylist[] = [...MOCK_FEED].sort(
  (a, b) => b.viewCount - a.viewCount,
);

export const MOCK_SONGS: Song[] = [
  {
    id: "s1",
    title: "Midnight Pulse",
    artist: "Synthwave Collective",
    album: "Neon Dreams",
    duration: 214,
    coverUrl: "",
    spotifyUrl: "",
    addedAt: BigInt(Date.now()),
  },
  {
    id: "s2",
    title: "Lagos at Dawn",
    artist: "Burna Boy",
    album: "Love Damini",
    duration: 198,
    coverUrl: "",
    spotifyUrl: "",
    addedAt: BigInt(Date.now()),
  },
  {
    id: "s3",
    title: "Dark Energy",
    artist: "Travis Scott",
    album: "Astroworld",
    duration: 185,
    coverUrl: "",
    spotifyUrl: "",
    addedAt: BigInt(Date.now()),
  },
  {
    id: "s4",
    title: "Sunday Feels",
    artist: "Frank Ocean",
    album: "Blonde",
    duration: 256,
    coverUrl: "",
    spotifyUrl: "",
    addedAt: BigInt(Date.now()),
  },
  {
    id: "s5",
    title: "North London Mandem",
    artist: "Central Cee",
    album: "Wild West",
    duration: 172,
    coverUrl: "",
    spotifyUrl: "",
    addedAt: BigInt(Date.now()),
  },
];

export const MOCK_SONG_RESULTS: SongResult[] = [
  {
    title: "Blinding Lights",
    artist: "The Weeknd",
    duration: "3:20",
    famousArtist: "The Weeknd",
  },
  {
    title: "God's Plan",
    artist: "Drake",
    duration: "3:18",
    famousArtist: "Drake",
  },
  {
    title: "HUMBLE.",
    artist: "Kendrick Lamar",
    duration: "2:57",
    famousArtist: "Kendrick Lamar",
  },
  {
    title: "Shape of You",
    artist: "Ed Sheeran",
    duration: "3:53",
    famousArtist: "Ed Sheeran",
  },
  {
    title: "Bad Guy",
    artist: "Billie Eilish",
    duration: "3:14",
    famousArtist: "Billie Eilish",
  },
  {
    title: "Levitating",
    artist: "Dua Lipa",
    duration: "3:23",
    famousArtist: "Dua Lipa",
  },
  {
    title: "Starboy",
    artist: "The Weeknd ft. Daft Punk",
    duration: "3:50",
    famousArtist: "The Weeknd",
  },
  {
    title: "Sicko Mode",
    artist: "Travis Scott",
    duration: "5:12",
    famousArtist: "Travis Scott",
  },
  {
    title: "Montero",
    artist: "Lil Nas X",
    duration: "2:17",
    famousArtist: "Lil Nas X",
  },
  {
    title: "Industry Baby",
    artist: "Lil Nas X ft. Jack Harlow",
    duration: "3:32",
    famousArtist: "Lil Nas X",
  },
  {
    title: "Midnight Rain",
    artist: "Taylor Swift",
    duration: "5:41",
    famousArtist: "Taylor Swift",
  },
  {
    title: "As It Was",
    artist: "Harry Styles",
    duration: "2:37",
    famousArtist: "Harry Styles",
  },
  {
    title: "Anti-Hero",
    artist: "Taylor Swift",
    duration: "3:20",
    famousArtist: "Taylor Swift",
  },
  { title: "Heat Waves", artist: "Glass Animals", duration: "3:59" },
  {
    title: "Stay",
    artist: "The Kid LAROI & Justin Bieber",
    duration: "2:21",
    famousArtist: "Justin Bieber",
  },
  {
    title: "Peaches",
    artist: "Justin Bieber ft. Daniel Caesar",
    duration: "3:18",
    famousArtist: "Justin Bieber",
  },
  {
    title: "Essence",
    artist: "Wizkid ft. Tems",
    duration: "3:22",
    famousArtist: "Wizkid",
  },
  {
    title: "Essence (Remix)",
    artist: "Wizkid ft. Justin Bieber",
    duration: "3:25",
    famousArtist: "Wizkid",
  },
  {
    title: "Love Nwantiti",
    artist: "CKay",
    duration: "2:34",
    famousArtist: "CKay",
  },
  {
    title: "Afrobeats",
    artist: "Burna Boy",
    duration: "3:44",
    famousArtist: "Burna Boy",
  },
  { title: "Rush", artist: "Ayra Starr", duration: "2:56" },
  { title: "Midnight City", artist: "M83", duration: "4:03" },
  { title: "Do I Wanna Know?", artist: "Arctic Monkeys", duration: "4:32" },
  { title: "Levitation", artist: "Beach House", duration: "5:02" },
  { title: "Motion Picture Soundtrack", artist: "Radiohead", duration: "5:38" },
];

const MOCK_COLLABORATORS: User[] = [MOCK_USER_2, MOCK_USER_4];

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 1,
    userId: "u1",
    fromUserId: "u2",
    fromUser: MOCK_USER_2,
    kind: "like",
    playlistId: 1,
    playlistTitle: "Late Night Frequencies",
    timestamp: Date.now() - 1000 * 60 * 2, // 2 min ago
    read: false,
  },
  {
    id: 2,
    userId: "u1",
    fromUserId: "u3",
    fromUser: MOCK_USER_3,
    kind: "follow",
    timestamp: Date.now() - 1000 * 60 * 15, // 15 min ago
    read: false,
  },
  {
    id: 3,
    userId: "u1",
    fromUserId: "u4",
    fromUser: MOCK_USER_4,
    kind: "like",
    playlistId: 2,
    playlistTitle: "UK Drill Masters",
    timestamp: Date.now() - 1000 * 60 * 60, // 1 hour ago
    read: true,
  },
  {
    id: 4,
    userId: "u1",
    fromUserId: "u2",
    fromUser: MOCK_USER_2,
    kind: "follow",
    timestamp: Date.now() - 1000 * 60 * 60 * 3, // 3 hours ago
    read: true,
  },
];
