import UserTypes "../types/users";
import PlaylistTypes "../types/playlists";
import NotifTypes "../types/notifications";
import Common "../types/common";
import SocialLib "../lib/social";
import NotifLib "../lib/notifications";
import Map "mo:core/Map";
import Set "mo:core/Set";
import List "mo:core/List";
import Principal "mo:core/Principal";

mixin (
  playlists : Map.Map<PlaylistTypes.PlaylistId, PlaylistTypes.PlaylistInternal>,
  users : Map.Map<UserTypes.UserId, UserTypes.UserInternal>,
  follows : Map.Map<UserTypes.UserId, Set.Set<UserTypes.UserId>>,
  likes : Map.Map<UserTypes.UserId, Set.Set<PlaylistTypes.PlaylistId>>,
  saves : Map.Map<UserTypes.UserId, Set.Set<PlaylistTypes.PlaylistId>>,
  notifications : Map.Map<UserTypes.UserId, List.List<NotifTypes.NotificationInternal>>,
  nextNotificationId : Common.Counter,
) {
  // Like a playlist — also sends a notification to the owner
  public shared ({ caller }) func likePlaylist(playlistId : PlaylistTypes.PlaylistId) : async Bool {
    let liked = SocialLib.likePlaylist(playlists, likes, caller, playlistId);
    if (liked) {
      // Notify playlist owner
      switch (playlists.get(playlistId)) {
        case (?pl) {
          NotifLib.createNotification(notifications, nextNotificationId, pl.creatorId, caller, #like, ?playlistId);
        };
        case null {};
      };
    };
    liked
  };

  // Unlike a playlist
  public shared ({ caller }) func unlikePlaylist(playlistId : PlaylistTypes.PlaylistId) : async Bool {
    SocialLib.unlikePlaylist(playlists, likes, caller, playlistId);
  };

  // Save a playlist to personal collection
  public shared ({ caller }) func savePlaylist(playlistId : PlaylistTypes.PlaylistId) : async Bool {
    SocialLib.savePlaylist(playlists, saves, caller, playlistId);
  };

  // Unsave a playlist from personal collection
  public shared ({ caller }) func unsavePlaylist(playlistId : PlaylistTypes.PlaylistId) : async Bool {
    SocialLib.unsavePlaylist(playlists, saves, caller, playlistId);
  };

  // Check if the caller has liked a playlist
  public query ({ caller }) func hasLiked(playlistId : PlaylistTypes.PlaylistId) : async Bool {
    SocialLib.isLiked(likes, caller, playlistId);
  };

  // Check if the caller has saved a playlist
  public query ({ caller }) func hasSaved(playlistId : PlaylistTypes.PlaylistId) : async Bool {
    SocialLib.isSaved(saves, caller, playlistId);
  };

  // Get home feed: playlists from followed users, newest first
  public shared ({ caller }) func getHomeFeed(limit : Nat, offset : Nat) : async [SocialLib.FeedPlaylist] {
    SocialLib.getHomeFeed(playlists, users, follows, likes, saves, caller, limit, offset);
  };

  // Get trending feed: playlists sorted by engagement (likes + saves)
  public shared ({ caller }) func getTrendingFeed(limit : Nat, offset : Nat) : async [SocialLib.FeedPlaylist] {
    let callerOpt : ?UserTypes.UserId = if (caller.isAnonymous()) null else ?caller;
    SocialLib.getTrendingFeed(playlists, users, likes, saves, callerOpt, limit, offset);
  };

  // Search playlists by title or creator display name
  public shared ({ caller }) func searchPlaylists(
    searchTerm : Text,
    limit : Nat,
    offset : Nat,
  ) : async [SocialLib.FeedPlaylist] {
    let callerOpt : ?UserTypes.UserId = if (caller.isAnonymous()) null else ?caller;
    SocialLib.searchPlaylists(playlists, users, likes, saves, callerOpt, searchTerm, limit, offset);
  };

  // Get saved playlists for the caller
  public shared ({ caller }) func getSavedPlaylists() : async [SocialLib.FeedPlaylist] {
    SocialLib.getSavedPlaylists(playlists, users, saves, likes, caller);
  };
};
