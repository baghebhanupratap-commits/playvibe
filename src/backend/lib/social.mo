import UserTypes "../types/users";
import PlaylistTypes "../types/playlists";
import Map "mo:core/Map";
import Set "mo:core/Set";
import List "mo:core/List";
import Array "mo:core/Array";
import Text "mo:core/Text";

module {
  public type UserId = UserTypes.UserId;
  public type PlaylistId = PlaylistTypes.PlaylistId;
  public type Playlist = PlaylistTypes.Playlist;
  public type PlaylistInternal = PlaylistTypes.PlaylistInternal;
  public type UserInternal = UserTypes.UserInternal;
  public type User = UserTypes.User;

  public type FeedPlaylist = {
    playlist : Playlist;
    creator : User;
    isLiked : Bool;
    isSaved : Bool;
  };

  // Helper: build public User from UserInternal
  func toPublicUser(u : UserInternal) : User {
    {
      id = u.id;
      displayName = u.displayName;
      bio = u.bio;
      avatarUrl = u.avatarUrl;
      followerCount = u.followerCount;
      followingCount = u.followingCount;
      createdAt = u.createdAt;
    };
  };

  // Helper: build public Playlist from PlaylistInternal
  func toPublicPlaylist(pl : PlaylistInternal) : Playlist {
    {
      id = pl.id;
      creatorId = pl.creatorId;
      title = pl.title;
      description = pl.description;
      coverImageUrl = pl.coverImageUrl;
      isPublic = pl.isPublic;
      songCount = pl.songCount;
      likeCount = pl.likeCount;
      saveCount = pl.saveCount;
      viewCount = pl.viewCount;
      createdAt = pl.createdAt;
      updatedAt = pl.updatedAt;
      collaborationEnabled = pl.collaborationEnabled;
      inviteCode = pl.inviteCode;
    };
  };

  // Helper: check if a user has liked/saved a playlist
  func checkLiked(likes : Map.Map<UserId, Set.Set<PlaylistId>>, caller : UserId, playlistId : PlaylistId) : Bool {
    switch (likes.get(caller)) {
      case null false;
      case (?s) s.contains(playlistId);
    };
  };

  // Helper: build FeedPlaylist
  func buildFeedItem(
    pl : PlaylistInternal,
    users : Map.Map<UserId, UserInternal>,
    likes : Map.Map<UserId, Set.Set<PlaylistId>>,
    saves : Map.Map<UserId, Set.Set<PlaylistId>>,
    caller : ?UserId,
  ) : ?FeedPlaylist {
    switch (users.get(pl.creatorId)) {
      case null null;
      case (?creator) {
        let liked = switch (caller) { case null false; case (?c) checkLiked(likes, c, pl.id) };
        let saved = switch (caller) { case null false; case (?c) checkLiked(saves, c, pl.id) };
        ?{
          playlist = toPublicPlaylist(pl);
          creator = toPublicUser(creator);
          isLiked = liked;
          isSaved = saved;
        };
      };
    };
  };

  // Toggle helper for likes/saves sets
  func addToSet(
    map : Map.Map<UserId, Set.Set<PlaylistId>>,
    caller : UserId,
    playlistId : PlaylistId,
  ) : Bool {
    let s = switch (map.get(caller)) {
      case (?existing) existing;
      case null {
        let fresh = Set.empty<PlaylistId>();
        map.add(caller, fresh);
        fresh;
      };
    };
    if (s.contains(playlistId)) false else { s.add(playlistId); true };
  };

  func removeFromSet(
    map : Map.Map<UserId, Set.Set<PlaylistId>>,
    caller : UserId,
    playlistId : PlaylistId,
  ) : Bool {
    switch (map.get(caller)) {
      case null false;
      case (?s) {
        if (not s.contains(playlistId)) false else { s.remove(playlistId); true };
      };
    };
  };

  public func likePlaylist(
    playlists : Map.Map<PlaylistId, PlaylistInternal>,
    likes : Map.Map<UserId, Set.Set<PlaylistId>>,
    caller : UserId,
    playlistId : PlaylistId,
  ) : Bool {
    switch (playlists.get(playlistId)) {
      case null false;
      case (?pl) {
        if (addToSet(likes, caller, playlistId)) {
          pl.likeCount += 1;
          true;
        } else false;
      };
    };
  };

  public func unlikePlaylist(
    playlists : Map.Map<PlaylistId, PlaylistInternal>,
    likes : Map.Map<UserId, Set.Set<PlaylistId>>,
    caller : UserId,
    playlistId : PlaylistId,
  ) : Bool {
    switch (playlists.get(playlistId)) {
      case null false;
      case (?pl) {
        if (removeFromSet(likes, caller, playlistId)) {
          if (pl.likeCount > 0) pl.likeCount -= 1;
          true;
        } else false;
      };
    };
  };

  public func savePlaylist(
    playlists : Map.Map<PlaylistId, PlaylistInternal>,
    saves : Map.Map<UserId, Set.Set<PlaylistId>>,
    caller : UserId,
    playlistId : PlaylistId,
  ) : Bool {
    switch (playlists.get(playlistId)) {
      case null false;
      case (?pl) {
        if (addToSet(saves, caller, playlistId)) {
          pl.saveCount += 1;
          true;
        } else false;
      };
    };
  };

  public func unsavePlaylist(
    playlists : Map.Map<PlaylistId, PlaylistInternal>,
    saves : Map.Map<UserId, Set.Set<PlaylistId>>,
    caller : UserId,
    playlistId : PlaylistId,
  ) : Bool {
    switch (playlists.get(playlistId)) {
      case null false;
      case (?pl) {
        if (removeFromSet(saves, caller, playlistId)) {
          if (pl.saveCount > 0) pl.saveCount -= 1;
          true;
        } else false;
      };
    };
  };

  public func isLiked(
    likes : Map.Map<UserId, Set.Set<PlaylistId>>,
    caller : UserId,
    playlistId : PlaylistId,
  ) : Bool {
    checkLiked(likes, caller, playlistId);
  };

  public func isSaved(
    saves : Map.Map<UserId, Set.Set<PlaylistId>>,
    caller : UserId,
    playlistId : PlaylistId,
  ) : Bool {
    checkLiked(saves, caller, playlistId);
  };

  public func getHomeFeed(
    playlists : Map.Map<PlaylistId, PlaylistInternal>,
    users : Map.Map<UserId, UserInternal>,
    follows : Map.Map<UserId, Set.Set<UserId>>,
    likes : Map.Map<UserId, Set.Set<PlaylistId>>,
    saves : Map.Map<UserId, Set.Set<PlaylistId>>,
    caller : UserId,
    limit : Nat,
    offset : Nat,
  ) : [FeedPlaylist] {
    let followedUsers = switch (follows.get(caller)) {
      case null Set.empty<UserId>();
      case (?s) s;
    };

    let result = List.empty<FeedPlaylist>();
    playlists.forEach(func(_id, pl) {
      if (pl.isPublic and followedUsers.contains(pl.creatorId)) {
        switch (buildFeedItem(pl, users, likes, saves, ?caller)) {
          case null {};
          case (?item) result.add(item);
        };
      };
    });

    // Sort by createdAt descending (newest first)
    let arr = result.toArray();
    let sorted = arr.sort(func(a, b) {
      if (a.playlist.createdAt > b.playlist.createdAt) #less
      else if (a.playlist.createdAt < b.playlist.createdAt) #greater
      else #equal;
    });
    // Paginate
    let total = sorted.size();
    if (offset >= total) return [];
    let end = if (offset + limit > total) total else offset + limit;
    sorted.sliceToArray(offset, end);
  };

  public func getTrendingFeed(
    playlists : Map.Map<PlaylistId, PlaylistInternal>,
    users : Map.Map<UserId, UserInternal>,
    likes : Map.Map<UserId, Set.Set<PlaylistId>>,
    saves : Map.Map<UserId, Set.Set<PlaylistId>>,
    caller : ?UserId,
    limit : Nat,
    offset : Nat,
  ) : [FeedPlaylist] {
    let result = List.empty<FeedPlaylist>();
    playlists.forEach(func(_id, pl) {
      if (pl.isPublic) {
        switch (buildFeedItem(pl, users, likes, saves, caller)) {
          case null {};
          case (?item) result.add(item);
        };
      };
    });

    // Sort by likeCount + saveCount descending
    let arr = result.toArray();
    let sorted = arr.sort(func(a, b) {
      let scoreA = a.playlist.likeCount + a.playlist.saveCount;
      let scoreB = b.playlist.likeCount + b.playlist.saveCount;
      if (scoreA > scoreB) #less
      else if (scoreA < scoreB) #greater
      else #equal;
    });
    let total = sorted.size();
    if (offset >= total) return [];
    let end = if (offset + limit > total) total else offset + limit;
    sorted.sliceToArray(offset, end);
  };

  public func searchPlaylists(
    playlists : Map.Map<PlaylistId, PlaylistInternal>,
    users : Map.Map<UserId, UserInternal>,
    likes : Map.Map<UserId, Set.Set<PlaylistId>>,
    saves : Map.Map<UserId, Set.Set<PlaylistId>>,
    caller : ?UserId,
    searchTerm : Text,
    limit : Nat,
    offset : Nat,
  ) : [FeedPlaylist] {
    let lowerTerm = searchTerm.toLower();
    let result = List.empty<FeedPlaylist>();
    playlists.forEach(func(_id, pl) {
      if (pl.isPublic) {
        let titleMatch = pl.title.toLower().contains(#text lowerTerm);
        let creatorMatch = switch (users.get(pl.creatorId)) {
          case null false;
          case (?u) u.displayName.toLower().contains(#text lowerTerm);
        };
        if (titleMatch or creatorMatch) {
          switch (buildFeedItem(pl, users, likes, saves, caller)) {
            case null {};
            case (?item) result.add(item);
          };
        };
      };
    });

    let arr = result.toArray();
    let total = arr.size();
    if (offset >= total) return [];
    let end = if (offset + limit > total) total else offset + limit;
    arr.sliceToArray(offset, end);
  };

  public func getSavedPlaylists(
    playlists : Map.Map<PlaylistId, PlaylistInternal>,
    users : Map.Map<UserId, UserInternal>,
    saves : Map.Map<UserId, Set.Set<PlaylistId>>,
    likes : Map.Map<UserId, Set.Set<PlaylistId>>,
    caller : UserId,
  ) : [FeedPlaylist] {
    switch (saves.get(caller)) {
      case null [];
      case (?savedSet) {
        let result = List.empty<FeedPlaylist>();
        savedSet.forEach(func(playlistId) {
          switch (playlists.get(playlistId)) {
            case null {};
            case (?pl) {
              switch (buildFeedItem(pl, users, likes, saves, ?caller)) {
                case null {};
                case (?item) result.add(item);
              };
            };
          };
        });
        result.toArray();
      };
    };
  };
};
