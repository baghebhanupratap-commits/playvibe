import UserTypes "types/users";
import PlaylistTypes "types/playlists";
import NotifTypes "types/notifications";
import Common "types/common";
import UsersMixin "mixins/users-api";
import PlaylistsMixin "mixins/playlists-api";
import SocialMixin "mixins/social-api";
import SongsMixin "mixins/songs-api";
import CollaborationMixin "mixins/collaboration-api";
import NotificationsMixin "mixins/notifications-api";
import Migration "migration";
import Map "mo:core/Map";
import Set "mo:core/Set";
import List "mo:core/List";

(with migration = Migration.run)
actor {
  // --- User state ---
  let users = Map.empty<UserTypes.UserId, UserTypes.UserInternal>();
  let follows = Map.empty<UserTypes.UserId, Set.Set<UserTypes.UserId>>();

  // --- Playlist state ---
  let playlists = Map.empty<PlaylistTypes.PlaylistId, PlaylistTypes.PlaylistInternal>();
  let songs = Map.empty<PlaylistTypes.SongId, PlaylistTypes.Song>();
  let nextPlaylistId : Common.Counter = { var value = 0 };
  let nextSongId : Common.Counter = { var value = 0 };

  // --- Social state ---
  let likes = Map.empty<UserTypes.UserId, Set.Set<PlaylistTypes.PlaylistId>>();
  let saves = Map.empty<UserTypes.UserId, Set.Set<PlaylistTypes.PlaylistId>>();

  // --- Collaboration state ---
  let collaborators = Map.empty<PlaylistTypes.PlaylistId, Set.Set<UserTypes.UserId>>();

  // --- Notification state ---
  let notifications = Map.empty<UserTypes.UserId, List.List<NotifTypes.NotificationInternal>>();
  let nextNotificationId : Common.Counter = { var value = 0 };

  // --- Mixins ---
  include UsersMixin(users, follows, notifications, nextNotificationId);
  include PlaylistsMixin(playlists, songs, nextPlaylistId, nextSongId, collaborators);
  include SocialMixin(playlists, users, follows, likes, saves, notifications, nextNotificationId);
  include SongsMixin();
  include CollaborationMixin(playlists, users, collaborators);
  include NotificationsMixin(notifications);
};
