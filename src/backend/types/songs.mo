import Common "common";

module {
  public type UserId = Common.UserId;
  public type PlaylistId = Common.PlaylistId;
  public type Timestamp = Common.Timestamp;

  // Result type for global song search
  public type SongResult = {
    title : Text;
    artist : Text;
    duration : Text;
    // Present if the artist matches a verified famous artist
    famousArtist : ?Text;
  };
};
