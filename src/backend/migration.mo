import Map "mo:core/Map";
import Set "mo:core/Set";
import List "mo:core/List";
import PlaylistTypes "./types/playlists";
import UserTypes "./types/users";
import NotifTypes "./types/notifications";
import Common "./types/common";

module {
  // --- Old types (copied from .old/src/backend/types/playlists.mo) ---
  type OldPlaylistInternal = {
    id : Nat;
    creatorId : Principal;
    var title : Text;
    var description : Text;
    var coverImageUrl : Text;
    var isPublic : Bool;
    var songCount : Nat;
    var likeCount : Nat;
    var saveCount : Nat;
    var viewCount : Nat;
    createdAt : Int;
    var updatedAt : Int;
  };

  type OldActor = {
    users : Map.Map<UserTypes.UserId, UserTypes.UserInternal>;
    follows : Map.Map<UserTypes.UserId, Set.Set<UserTypes.UserId>>;
    playlists : Map.Map<PlaylistTypes.PlaylistId, OldPlaylistInternal>;
    songs : Map.Map<PlaylistTypes.SongId, PlaylistTypes.Song>;
    nextPlaylistId : Common.Counter;
    nextSongId : Common.Counter;
    likes : Map.Map<UserTypes.UserId, Set.Set<PlaylistTypes.PlaylistId>>;
    saves : Map.Map<UserTypes.UserId, Set.Set<PlaylistTypes.PlaylistId>>;
  };

  type NewActor = {
    users : Map.Map<UserTypes.UserId, UserTypes.UserInternal>;
    follows : Map.Map<UserTypes.UserId, Set.Set<UserTypes.UserId>>;
    playlists : Map.Map<PlaylistTypes.PlaylistId, PlaylistTypes.PlaylistInternal>;
    songs : Map.Map<PlaylistTypes.SongId, PlaylistTypes.Song>;
    nextPlaylistId : Common.Counter;
    nextSongId : Common.Counter;
    likes : Map.Map<UserTypes.UserId, Set.Set<PlaylistTypes.PlaylistId>>;
    saves : Map.Map<UserTypes.UserId, Set.Set<PlaylistTypes.PlaylistId>>;
    collaborators : Map.Map<PlaylistTypes.PlaylistId, Set.Set<UserTypes.UserId>>;
    notifications : Map.Map<UserTypes.UserId, List.List<NotifTypes.NotificationInternal>>;
    nextNotificationId : Common.Counter;
  };

  public func run(old : OldActor) : NewActor {
    // Migrate playlists: add collaborationEnabled=false, inviteCode=null to each entry
    let playlists = old.playlists.map<PlaylistTypes.PlaylistId, OldPlaylistInternal, PlaylistTypes.PlaylistInternal>(
      func(_id, pl) {
        {
          id = pl.id;
          creatorId = pl.creatorId;
          var title = pl.title;
          var description = pl.description;
          var coverImageUrl = pl.coverImageUrl;
          var isPublic = pl.isPublic;
          var songCount = pl.songCount;
          var likeCount = pl.likeCount;
          var saveCount = pl.saveCount;
          var viewCount = pl.viewCount;
          createdAt = pl.createdAt;
          var updatedAt = pl.updatedAt;
          var collaborationEnabled = false;
          var inviteCode = null : ?Text;
        };
      }
    );
    {
      users = old.users;
      follows = old.follows;
      playlists;
      songs = old.songs;
      nextPlaylistId = old.nextPlaylistId;
      nextSongId = old.nextSongId;
      likes = old.likes;
      saves = old.saves;
      collaborators = Map.empty<PlaylistTypes.PlaylistId, Set.Set<UserTypes.UserId>>();
      notifications = Map.empty<UserTypes.UserId, List.List<NotifTypes.NotificationInternal>>();
      nextNotificationId = { var value = 0 };
    };
  };
};
