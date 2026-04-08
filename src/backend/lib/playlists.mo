import Types "../types/playlists";
import UserTypes "../types/users";
import Map "mo:core/Map";
import Set "mo:core/Set";
import List "mo:core/List";
import Time "mo:core/Time";
import Array "mo:core/Array";

module {
  public type PlaylistInternal = Types.PlaylistInternal;
  public type Playlist = Types.Playlist;
  public type Song = Types.Song;
  public type PlaylistId = Types.PlaylistId;
  public type SongId = Types.SongId;
  public type UserId = Types.UserId;
  public type UsersSet = Set.Set<UserTypes.UserId>;

  public func toPublic(self : PlaylistInternal) : Playlist {
    {
      id = self.id;
      creatorId = self.creatorId;
      title = self.title;
      description = self.description;
      coverImageUrl = self.coverImageUrl;
      isPublic = self.isPublic;
      songCount = self.songCount;
      likeCount = self.likeCount;
      saveCount = self.saveCount;
      viewCount = self.viewCount;
      createdAt = self.createdAt;
      updatedAt = self.updatedAt;
      collaborationEnabled = self.collaborationEnabled;
      inviteCode = self.inviteCode;
    };
  };

  public func createPlaylist(
    playlists : Map.Map<PlaylistId, PlaylistInternal>,
    nextId : Nat,
    caller : UserId,
    args : Types.CreatePlaylistArgs,
  ) : Playlist {
    let now = Time.now();
    let playlist : PlaylistInternal = {
      id = nextId;
      creatorId = caller;
      var title = args.title;
      var description = args.description;
      var coverImageUrl = args.coverImageUrl;
      var isPublic = args.isPublic;
      var songCount = 0;
      var likeCount = 0;
      var saveCount = 0;
      var viewCount = 0;
      createdAt = now;
      var updatedAt = now;
      var collaborationEnabled = false;
      var inviteCode = null;
    };
    playlists.add(nextId, playlist);
    toPublic(playlist);
  };

  public func updatePlaylist(
    playlists : Map.Map<PlaylistId, PlaylistInternal>,
    caller : UserId,
    playlistId : PlaylistId,
    args : Types.UpdatePlaylistArgs,
  ) : Bool {
    switch (playlists.get(playlistId)) {
      case null false;
      case (?pl) {
        if (pl.creatorId != caller) return false;
        pl.title := args.title;
        pl.description := args.description;
        pl.coverImageUrl := args.coverImageUrl;
        pl.isPublic := args.isPublic;
        pl.updatedAt := Time.now();
        true;
      };
    };
  };

  public func deletePlaylist(
    playlists : Map.Map<PlaylistId, PlaylistInternal>,
    songs : Map.Map<SongId, Song>,
    caller : UserId,
    playlistId : PlaylistId,
  ) : Bool {
    switch (playlists.get(playlistId)) {
      case null false;
      case (?pl) {
        if (pl.creatorId != caller) return false;
        // Remove all songs belonging to this playlist
        let toRemove = List.empty<SongId>();
        songs.forEach(func(songId, song) {
          if (song.playlistId == playlistId) toRemove.add(songId);
        });
        toRemove.forEach(func(songId) { songs.remove(songId) });
        playlists.remove(playlistId);
        true;
      };
    };
  };

  public func getPlaylist(
    playlists : Map.Map<PlaylistId, PlaylistInternal>,
    caller : ?UserId,
    playlistId : PlaylistId,
  ) : ?Playlist {
    switch (playlists.get(playlistId)) {
      case null null;
      case (?pl) {
        // Private playlists are only visible to creator
        if (not pl.isPublic) {
          switch (caller) {
            case null null;
            case (?c) {
              if (c == pl.creatorId) ?toPublic(pl) else null;
            };
          };
        } else {
          ?toPublic(pl);
        };
      };
    };
  };

  public func addSong(
    playlists : Map.Map<PlaylistId, PlaylistInternal>,
    songs : Map.Map<SongId, Song>,
    nextSongId : Nat,
    caller : UserId,
    playlistId : PlaylistId,
    args : Types.AddSongArgs,
  ) : ?Song {
    switch (playlists.get(playlistId)) {
      case null null;
      case (?pl) {
        if (pl.creatorId != caller) return null;
        let song : Song = {
          id = nextSongId;
          playlistId = playlistId;
          title = args.title;
          artist = args.artist;
          duration = args.duration;
          orderIndex = args.orderIndex;
        };
        songs.add(nextSongId, song);
        pl.songCount += 1;
        pl.updatedAt := Time.now();
        ?song;
      };
    };
  };

  /// Add a song — allows collaborators in addition to the owner
  public func addSongByCollaborator(
    playlists : Map.Map<PlaylistId, PlaylistInternal>,
    songs : Map.Map<SongId, Song>,
    collaborators : Map.Map<PlaylistId, UsersSet>,
    nextSongId : Nat,
    caller : UserId,
    playlistId : PlaylistId,
    args : Types.AddSongArgs,
  ) : ?Song {
    switch (playlists.get(playlistId)) {
      case null null;
      case (?pl) {
        let isOwner = pl.creatorId == caller;
        let isCollab = switch (collaborators.get(playlistId)) {
          case null false;
          case (?s) s.contains(caller);
        };
        if (not isOwner and not isCollab) return null;
        let song : Song = {
          id = nextSongId;
          playlistId = playlistId;
          title = args.title;
          artist = args.artist;
          duration = args.duration;
          orderIndex = args.orderIndex;
        };
        songs.add(nextSongId, song);
        pl.songCount += 1;
        pl.updatedAt := Time.now();
        ?song;
      };
    };
  };

  public func removeSong(
    playlists : Map.Map<PlaylistId, PlaylistInternal>,
    songs : Map.Map<SongId, Song>,
    caller : UserId,
    playlistId : PlaylistId,
    songId : SongId,
  ) : Bool {
    switch (playlists.get(playlistId)) {
      case null false;
      case (?pl) {
        if (pl.creatorId != caller) return false;
        switch (songs.get(songId)) {
          case null false;
          case (?song) {
            if (song.playlistId != playlistId) return false;
            songs.remove(songId);
            if (pl.songCount > 0) pl.songCount -= 1;
            pl.updatedAt := Time.now();
            true;
          };
        };
      };
    };
  };

  /// Remove a song — allows collaborators in addition to the owner
  public func removeSongByCollaborator(
    playlists : Map.Map<PlaylistId, PlaylistInternal>,
    songs : Map.Map<SongId, Song>,
    collaborators : Map.Map<PlaylistId, UsersSet>,
    caller : UserId,
    playlistId : PlaylistId,
    songId : SongId,
  ) : Bool {
    switch (playlists.get(playlistId)) {
      case null false;
      case (?pl) {
        let isOwner = pl.creatorId == caller;
        let isCollab = switch (collaborators.get(playlistId)) {
          case null false;
          case (?s) s.contains(caller);
        };
        if (not isOwner and not isCollab) return false;
        switch (songs.get(songId)) {
          case null false;
          case (?song) {
            if (song.playlistId != playlistId) return false;
            songs.remove(songId);
            if (pl.songCount > 0) pl.songCount -= 1;
            pl.updatedAt := Time.now();
            true;
          };
        };
      };
    };
  };

  public func reorderSong(
    songs : Map.Map<SongId, Song>,
    _caller : UserId,
    playlistId : PlaylistId,
    songId : SongId,
    newOrderIndex : Nat,
  ) : Bool {
    // Songs are immutable records — reorder by replacing entry
    switch (songs.get(songId)) {
      case null false;
      case (?song) {
        if (song.playlistId != playlistId) return false;
        // Verify ownership via the songs map — we trust caller was validated by the mixin
        // Update the song with new orderIndex (songs are shared type so we replace)
        let updated : Song = {
          id = song.id;
          playlistId = song.playlistId;
          title = song.title;
          artist = song.artist;
          duration = song.duration;
          orderIndex = newOrderIndex;
        };
        songs.add(songId, updated);
        true;
      };
    };
  };

  public func getPlaylistSongs(
    songs : Map.Map<SongId, Song>,
    playlistId : PlaylistId,
  ) : [Song] {
    let result = List.empty<Song>();
    songs.forEach(func(_id, song) {
      if (song.playlistId == playlistId) result.add(song);
    });
    // Sort by orderIndex
    let arr = result.toArray();
    arr.sort<Song>(func(a, b) {
      if (a.orderIndex < b.orderIndex) #less
      else if (a.orderIndex > b.orderIndex) #greater
      else #equal;
    });
  };

  public func incrementViewCount(
    playlists : Map.Map<PlaylistId, PlaylistInternal>,
    playlistId : PlaylistId,
  ) : () {
    switch (playlists.get(playlistId)) {
      case null {};
      case (?pl) { pl.viewCount += 1 };
    };
  };

  public func getUserPlaylists(
    playlists : Map.Map<PlaylistId, PlaylistInternal>,
    caller : ?UserId,
    userId : UserId,
  ) : [Playlist] {
    let result = List.empty<Playlist>();
    playlists.forEach(func(_id, pl) {
      if (pl.creatorId == userId) {
        // Show private playlists only to owner
        let visible = if (pl.isPublic) true else {
          switch (caller) {
            case null false;
            case (?c) c == userId;
          };
        };
        if (visible) result.add(toPublic(pl));
      };
    });
    result.toArray();
  };
};
