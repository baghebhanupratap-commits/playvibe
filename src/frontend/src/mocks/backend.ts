import type { backendInterface, CollabResult, JoinResult, Notification, NotificationKind, SongResult } from "../backend";
import type { Principal } from "@icp-sdk/core/principal";

const mockPrincipal = { toString: () => "aaaaa-aa" } as Principal;

const mockUser1 = {
  id: mockPrincipal,
  bio: "Music lover & playlist curator 🎵",
  displayName: "DJ Aurora",
  createdAt: BigInt(1700000000000),
  avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=aurora",
  followerCount: BigInt(128400),
  followingCount: BigInt(512),
};

const mockUser2 = {
  id: { toString: () => "bbbbb-bb" } as Principal,
  bio: "Electronic & Ambient music enthusiast",
  displayName: "BeatMaster X",
  createdAt: BigInt(1700000000000),
  avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=beatmaster",
  followerCount: BigInt(92300),
  followingCount: BigInt(244),
};

const mockUser3 = {
  id: { toString: () => "ccccc-cc" } as Principal,
  bio: "Indie pop & chill vibes only",
  displayName: "Chloe Waves",
  createdAt: BigInt(1700000000000),
  avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=chloe",
  followerCount: BigInt(45700),
  followingCount: BigInt(120),
};

const mockPlaylist1 = {
  id: BigInt(1),
  coverImageUrl: "https://picsum.photos/seed/playlist1/400/400",
  title: "Summer Vibes 2025",
  likeCount: BigInt(24800),
  createdAt: BigInt(1700000000000),
  creatorId: mockPrincipal,
  description: "The best summer anthems to keep the energy going all day long",
  songCount: BigInt(24),
  updatedAt: BigInt(1700000000000),
  viewCount: BigInt(142000),
  isPublic: true,
  saveCount: BigInt(8900),
  collaborationEnabled: false,
};

const mockPlaylist2 = {
  id: BigInt(2),
  coverImageUrl: "https://picsum.photos/seed/playlist2/400/400",
  title: "Lo-Fi Study Session",
  likeCount: BigInt(18200),
  createdAt: BigInt(1700000000000),
  creatorId: { toString: () => "bbbbb-bb" } as Principal,
  description: "Perfect background music for deep focus and productivity",
  songCount: BigInt(18),
  updatedAt: BigInt(1700000000000),
  viewCount: BigInt(98000),
  isPublic: true,
  saveCount: BigInt(6400),
  collaborationEnabled: true,
};

const mockPlaylist3 = {
  id: BigInt(3),
  coverImageUrl: "https://picsum.photos/seed/playlist3/400/400",
  title: "Night Drive Essentials",
  likeCount: BigInt(31500),
  createdAt: BigInt(1700000000000),
  creatorId: { toString: () => "ccccc-cc" } as Principal,
  description: "Synth-wave and electronic beats for late night drives",
  songCount: BigInt(30),
  updatedAt: BigInt(1700000000000),
  viewCount: BigInt(210000),
  isPublic: true,
  saveCount: BigInt(12100),
  collaborationEnabled: false,
};

const mockPlaylist4 = {
  id: BigInt(4),
  coverImageUrl: "https://picsum.photos/seed/playlist4/400/400",
  title: "Throwback Hip Hop Classics",
  likeCount: BigInt(52000),
  createdAt: BigInt(1700000000000),
  creatorId: mockPrincipal,
  description: "90s and 2000s hip hop bangers that never get old",
  songCount: BigInt(40),
  updatedAt: BigInt(1700000000000),
  viewCount: BigInt(385000),
  isPublic: true,
  saveCount: BigInt(19700),
  collaborationEnabled: false,
};

const mockSongs = [
  { id: BigInt(1), title: "Blinding Lights", duration: "3:20", playlistId: BigInt(1), artist: "The Weeknd", orderIndex: BigInt(0) },
  { id: BigInt(2), title: "Levitating", duration: "3:23", playlistId: BigInt(1), artist: "Dua Lipa", orderIndex: BigInt(1) },
  { id: BigInt(3), title: "Stay", duration: "2:21", playlistId: BigInt(1), artist: "The Kid LAROI & Justin Bieber", orderIndex: BigInt(2) },
  { id: BigInt(4), title: "As It Was", duration: "2:37", playlistId: BigInt(1), artist: "Harry Styles", orderIndex: BigInt(3) },
];

const feedItems = [
  { creator: mockUser1, isLiked: true, isSaved: false, playlist: mockPlaylist1 },
  { creator: mockUser2, isLiked: false, isSaved: true, playlist: mockPlaylist2 },
  { creator: mockUser3, isLiked: false, isSaved: false, playlist: mockPlaylist3 },
  { creator: mockUser1, isLiked: true, isSaved: true, playlist: mockPlaylist4 },
];

const mockSongResults: SongResult[] = [
  { title: "Blinding Lights", duration: "3:20", artist: "The Weeknd", famousArtist: "The Weeknd" },
  { title: "Levitating", duration: "3:23", artist: "Dua Lipa" },
  { title: "Stay", duration: "2:21", artist: "The Kid LAROI & Justin Bieber" },
  { title: "As It Was", duration: "2:37", artist: "Harry Styles" },
  { title: "Bad Guy", duration: "3:14", artist: "Billie Eilish", famousArtist: "Billie Eilish" },
];

const mockNotifications: Notification[] = [
  {
    id: BigInt(1),
    userId: mockPrincipal,
    kind: "like" as unknown as NotificationKind,
    read: false,
    playlistId: BigInt(1),
    fromUserId: { toString: () => "bbbbb-bb" } as Principal,
    timestamp: BigInt(1700000000000),
  },
  {
    id: BigInt(2),
    userId: mockPrincipal,
    kind: "follow" as unknown as NotificationKind,
    read: true,
    fromUserId: { toString: () => "ccccc-cc" } as Principal,
    timestamp: BigInt(1700000000000),
  },
];

export const mockBackend: backendInterface = {
  addSong: async () => mockSongs[0],
  createPlaylist: async () => mockPlaylist1,
  deletePlaylist: async () => true,
  enableCollaboration: async (): Promise<CollabResult> => ({ __kind__: "ok", ok: "invite-code-mock-123" }),
  followUser: async () => true,
  getCollaborators: async () => [mockUser2, mockUser3],
  getFollowers: async () => [mockUser2, mockUser3],
  getFollowing: async () => [mockUser2, mockUser3],
  getHomeFeed: async () => feedItems,
  getMyProfile: async () => mockUser1,
  getNotifications: async () => mockNotifications,
  getPlaylist: async () => mockPlaylist1,
  getPlaylistSongs: async () => mockSongs,
  getSavedPlaylists: async () => [feedItems[1], feedItems[3]],
  getTrendingFeed: async () => feedItems,
  getUnreadCount: async () => BigInt(1),
  getUserPlaylists: async () => [mockPlaylist1, mockPlaylist2, mockPlaylist3, mockPlaylist4],
  getUserProfile: async () => mockUser2,
  hasLiked: async () => true,
  hasSaved: async () => false,
  isFollowingUser: async () => false,
  joinCollaboration: async (): Promise<JoinResult> => ({ __kind__: "ok", ok: null }),
  likePlaylist: async () => true,
  markAllNotificationsRead: async () => undefined,
  markNotificationRead: async () => undefined,
  removeCollaborator: async (): Promise<JoinResult> => ({ __kind__: "ok", ok: null }),
  removeSong: async () => true,
  reorderSong: async () => true,
  savePlaylist: async () => true,
  searchPlaylists: async () => feedItems,
  searchSongs: async () => mockSongResults,
  unfollowUser: async () => true,
  unlikePlaylist: async () => true,
  unsavePlaylist: async () => true,
  updatePlaylist: async () => true,
  updateProfile: async () => true,
  viewPlaylist: async () => undefined,
};
