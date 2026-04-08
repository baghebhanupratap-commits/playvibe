import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export interface AddSongArgs {
    title: string;
    duration: string;
    artist: string;
    orderIndex: bigint;
}
export type SongId = bigint;
export interface User {
    id: UserId;
    bio: string;
    displayName: string;
    createdAt: Timestamp;
    avatarUrl: string;
    followerCount: bigint;
    followingCount: bigint;
}
export interface Playlist {
    id: PlaylistId;
    coverImageUrl: string;
    title: string;
    likeCount: bigint;
    collaborationEnabled: boolean;
    createdAt: Timestamp;
    creatorId: UserId;
    description: string;
    songCount: bigint;
    updatedAt: Timestamp;
    viewCount: bigint;
    inviteCode?: string;
    isPublic: boolean;
    saveCount: bigint;
}
export type CollabResult = {
    __kind__: "ok";
    ok: string;
} | {
    __kind__: "err";
    err: string;
};
export type UserId = Principal;
export interface SongResult {
    title: string;
    duration: string;
    famousArtist?: string;
    artist: string;
}
export interface FeedPlaylist {
    creator: User;
    isLiked: boolean;
    isSaved: boolean;
    playlist: Playlist;
}
export interface Song {
    id: SongId;
    title: string;
    duration: string;
    playlistId: PlaylistId;
    artist: string;
    orderIndex: bigint;
}
export type PlaylistId = bigint;
export type NotificationId = bigint;
export interface Notification {
    id: NotificationId;
    userId: UserId;
    kind: NotificationKind;
    read: boolean;
    playlistId?: PlaylistId;
    fromUserId: UserId;
    timestamp: Timestamp;
}
export type JoinResult = {
    __kind__: "ok";
    ok: null;
} | {
    __kind__: "err";
    err: string;
};
export interface UpdatePlaylistArgs {
    coverImageUrl: string;
    title: string;
    description: string;
    isPublic: boolean;
}
export interface CreatePlaylistArgs {
    coverImageUrl: string;
    title: string;
    description: string;
    isPublic: boolean;
}
export enum NotificationKind {
    like = "like",
    follow = "follow"
}
export interface backendInterface {
    addSong(playlistId: PlaylistId, args: AddSongArgs): Promise<Song | null>;
    createPlaylist(args: CreatePlaylistArgs): Promise<Playlist>;
    deletePlaylist(playlistId: PlaylistId): Promise<boolean>;
    enableCollaboration(playlistId: PlaylistId): Promise<CollabResult>;
    followUser(targetId: UserId): Promise<boolean>;
    getCollaborators(playlistId: PlaylistId): Promise<Array<User>>;
    getFollowers(userId: UserId): Promise<Array<User>>;
    getFollowing(userId: UserId): Promise<Array<User>>;
    getHomeFeed(limit: bigint, offset: bigint): Promise<Array<FeedPlaylist>>;
    getMyProfile(): Promise<User>;
    getNotifications(): Promise<Array<Notification>>;
    getPlaylist(playlistId: PlaylistId): Promise<Playlist | null>;
    getPlaylistSongs(playlistId: PlaylistId): Promise<Array<Song>>;
    getSavedPlaylists(): Promise<Array<FeedPlaylist>>;
    getTrendingFeed(limit: bigint, offset: bigint): Promise<Array<FeedPlaylist>>;
    getUnreadCount(): Promise<bigint>;
    getUserPlaylists(userId: UserId): Promise<Array<Playlist>>;
    getUserProfile(userId: UserId): Promise<User | null>;
    hasLiked(playlistId: PlaylistId): Promise<boolean>;
    hasSaved(playlistId: PlaylistId): Promise<boolean>;
    isFollowingUser(targetId: UserId): Promise<boolean>;
    joinCollaboration(inviteCode: string): Promise<JoinResult>;
    likePlaylist(playlistId: PlaylistId): Promise<boolean>;
    markAllNotificationsRead(): Promise<void>;
    markNotificationRead(id: NotificationId): Promise<void>;
    removeCollaborator(playlistId: PlaylistId, userId: UserId): Promise<JoinResult>;
    removeSong(playlistId: PlaylistId, songId: SongId): Promise<boolean>;
    reorderSong(playlistId: PlaylistId, songId: SongId, newOrderIndex: bigint): Promise<boolean>;
    savePlaylist(playlistId: PlaylistId): Promise<boolean>;
    searchPlaylists(searchTerm: string, limit: bigint, offset: bigint): Promise<Array<FeedPlaylist>>;
    searchSongs(searchTerm: string): Promise<Array<SongResult>>;
    unfollowUser(targetId: UserId): Promise<boolean>;
    unlikePlaylist(playlistId: PlaylistId): Promise<boolean>;
    unsavePlaylist(playlistId: PlaylistId): Promise<boolean>;
    updatePlaylist(playlistId: PlaylistId, args: UpdatePlaylistArgs): Promise<boolean>;
    updateProfile(displayName: string, bio: string, avatarUrl: string): Promise<boolean>;
    viewPlaylist(playlistId: PlaylistId): Promise<void>;
}
