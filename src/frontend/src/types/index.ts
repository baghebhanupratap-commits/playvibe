export interface User {
  id: string;
  displayName: string;
  bio: string;
  avatarUrl: string;
  followerCount: number;
  followingCount: number;
  playlistCount: number;
  createdAt: bigint;
}

export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number;
  coverUrl: string;
  spotifyUrl: string;
  addedAt: bigint;
}

export interface SongResult {
  title: string;
  artist: string;
  duration: string; // "m:ss" format from backend
  famousArtist?: string;
}

export interface Playlist {
  id: string;
  title: string;
  description: string;
  coverUrl: string;
  isPublic: boolean;
  songCount: number;
  createdAt: bigint;
  updatedAt: bigint;
  creatorId: string;
  collaborationEnabled?: boolean;
  inviteCode?: string;
}

export interface FeedPlaylist {
  id: string;
  title: string;
  description: string;
  coverUrl: string;
  isPublic: boolean;
  collaborationEnabled: boolean;
  inviteCode?: string;
  songCount: number;
  createdAt: bigint;
  updatedAt: bigint;
  creator: User;
  likeCount: number;
  saveCount: number;
  viewCount: number;
  isLiked: boolean;
  isSaved: boolean;
}

export interface CreatePlaylistArgs {
  title: string;
  description: string;
  coverUrl: string;
  isPublic: boolean;
  collaborationEnabled?: boolean;
}

export interface UpdatePlaylistArgs {
  title?: string;
  description?: string;
  coverUrl?: string;
  isPublic?: boolean;
  collaborationEnabled?: boolean;
}

export interface AddSongArgs {
  title: string;
  artist: string;
  album: string;
  duration: number;
  coverUrl: string;
  spotifyUrl: string;
}

export interface Notification {
  id: number;
  userId: string;
  fromUserId: string;
  fromUser?: User;
  kind: "like" | "follow";
  playlistId?: number;
  playlistTitle?: string;
  timestamp: number;
  read: boolean;
}
