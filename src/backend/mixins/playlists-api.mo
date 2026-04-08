import PlaylistTypes "../types/playlists";
import UserTypes "../types/users";
import Common "../types/common";
import PlaylistLib "../lib/playlists";
import CollabLib "../lib/collaboration";
import Map "mo:core/Map";
import Set "mo:core/Set";
import Principal "mo:core/Principal";

mixin (
  playlists : Map.Map<PlaylistTypes.PlaylistId, PlaylistTypes.PlaylistInternal>,
  songs : Map.Map<PlaylistTypes.SongId, PlaylistTypes.Song>,
  nextPlaylistId : Common.Counter,
  nextSongId : Common.Counter,
  collaborators : Map.Map<PlaylistTypes.PlaylistId, Set.Set<UserTypes.UserId>>,
) {
  // Create a new playlist
  public shared ({ caller }) func createPlaylist(args : PlaylistTypes.CreatePlaylistArgs) : async PlaylistTypes.Playlist {
    let id = nextPlaylistId.value;
    nextPlaylistId.value += 1;
    PlaylistLib.createPlaylist(playlists, id, caller, args);
  };

  // Update an existing playlist (owner only)
  public shared ({ caller }) func updatePlaylist(
    playlistId : PlaylistTypes.PlaylistId,
    args : PlaylistTypes.UpdatePlaylistArgs,
  ) : async Bool {
    PlaylistLib.updatePlaylist(playlists, caller, playlistId, args);
  };

  // Delete a playlist (owner only)
  public shared ({ caller }) func deletePlaylist(playlistId : PlaylistTypes.PlaylistId) : async Bool {
    PlaylistLib.deletePlaylist(playlists, songs, caller, playlistId);
  };

  // Get a playlist by ID (respects public/private visibility)
  public shared ({ caller }) func getPlaylist(playlistId : PlaylistTypes.PlaylistId) : async ?PlaylistTypes.Playlist {
    let callerOpt : ?UserTypes.UserId = if (caller.isAnonymous()) null else ?caller;
    PlaylistLib.getPlaylist(playlists, callerOpt, playlistId);
  };

  // Get all playlists for a specific user (public ones for others, all for self)
  public shared ({ caller }) func getUserPlaylists(userId : UserTypes.UserId) : async [PlaylistTypes.Playlist] {
    let callerOpt : ?UserTypes.UserId = if (caller.isAnonymous()) null else ?caller;
    PlaylistLib.getUserPlaylists(playlists, callerOpt, userId);
  };

  // Add a song to a playlist (owner or collaborator)
  public shared ({ caller }) func addSong(
    playlistId : PlaylistTypes.PlaylistId,
    args : PlaylistTypes.AddSongArgs,
  ) : async ?PlaylistTypes.Song {
    let songId = nextSongId.value;
    nextSongId.value += 1;
    PlaylistLib.addSongByCollaborator(playlists, songs, collaborators, songId, caller, playlistId, args);
  };

  // Remove a song from a playlist (owner or collaborator)
  public shared ({ caller }) func removeSong(
    playlistId : PlaylistTypes.PlaylistId,
    songId : PlaylistTypes.SongId,
  ) : async Bool {
    PlaylistLib.removeSongByCollaborator(playlists, songs, collaborators, caller, playlistId, songId);
  };

  // Reorder a song within a playlist (owner or collaborator)
  public shared ({ caller }) func reorderSong(
    playlistId : PlaylistTypes.PlaylistId,
    songId : PlaylistTypes.SongId,
    newOrderIndex : Nat,
  ) : async Bool {
    switch (playlists.get(playlistId)) {
      case null false;
      case (?pl) {
        let isOwner = pl.creatorId == caller;
        let isCollab = CollabLib.isCollaborator(collaborators, playlistId, caller);
        if (not isOwner and not isCollab) return false;
        PlaylistLib.reorderSong(songs, caller, playlistId, songId, newOrderIndex);
      };
    };
  };

  // Get all songs for a playlist
  public query func getPlaylistSongs(playlistId : PlaylistTypes.PlaylistId) : async [PlaylistTypes.Song] {
    PlaylistLib.getPlaylistSongs(songs, playlistId);
  };

  // Increment view count when a playlist is opened
  public shared func viewPlaylist(playlistId : PlaylistTypes.PlaylistId) : async () {
    PlaylistLib.incrementViewCount(playlists, playlistId);
  };
};
