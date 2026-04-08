import SongLib "../lib/songs";

mixin () {
  /// Search for songs globally by query string.
  /// Returns SongResult[] with famousArtist: ?Text when artist is verified famous.
  public query func searchSongs(searchTerm : Text) : async [SongLib.SongResult] {
    SongLib.searchSongs([], searchTerm);
  };
};
