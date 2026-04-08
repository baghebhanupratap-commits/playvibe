import CollabLib "../lib/collaboration";
import UserTypes "../types/users";
import PlaylistTypes "../types/playlists";
import Map "mo:core/Map";
import Set "mo:core/Set";

mixin (
  playlists : Map.Map<PlaylistTypes.PlaylistId, PlaylistTypes.PlaylistInternal>,
  users : Map.Map<UserTypes.UserId, UserTypes.UserInternal>,
  collaborators : Map.Map<PlaylistTypes.PlaylistId, Set.Set<UserTypes.UserId>>,
) {
  /// Enable collaboration on a playlist, returning the invite code.
  public shared ({ caller }) func enableCollaboration(playlistId : PlaylistTypes.PlaylistId) : async CollabLib.CollabResult {
    CollabLib.enableCollaboration(playlists, collaborators, playlistId, caller);
  };

  /// Join a collaborative playlist via invite code.
  public shared ({ caller }) func joinCollaboration(inviteCode : Text) : async CollabLib.JoinResult {
    CollabLib.joinCollaboration(playlists, collaborators, inviteCode, caller);
  };

  /// Get the list of collaborators on a playlist.
  public query ({ caller }) func getCollaborators(playlistId : PlaylistTypes.PlaylistId) : async [UserTypes.User] {
    CollabLib.getCollaborators(playlists, collaborators, users, playlistId, caller);
  };

  /// Remove a collaborator from a playlist (owner only).
  public shared ({ caller }) func removeCollaborator(playlistId : PlaylistTypes.PlaylistId, userId : UserTypes.UserId) : async CollabLib.JoinResult {
    CollabLib.removeCollaborator(playlists, collaborators, playlistId, userId, caller);
  };
};
