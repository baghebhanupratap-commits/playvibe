import Common "common";

module {
  public type UserId = Common.UserId;
  public type PlaylistId = Common.PlaylistId;
  public type SongId = Common.SongId;
  public type Timestamp = Common.Timestamp;

  // Internal playlist with mutable engagement counters and collaboration fields
  public type PlaylistInternal = {
    id : PlaylistId;
    creatorId : UserId;
    var title : Text;
    var description : Text;
    var coverImageUrl : Text;
    var isPublic : Bool;
    var songCount : Nat;
    var likeCount : Nat;
    var saveCount : Nat;
    var viewCount : Nat;
    createdAt : Timestamp;
    var updatedAt : Timestamp;
    // Collaboration
    var collaborationEnabled : Bool;
    var inviteCode : ?Text;
  };

  // Public (shared) playlist type for API boundary
  public type Playlist = {
    id : PlaylistId;
    creatorId : UserId;
    title : Text;
    description : Text;
    coverImageUrl : Text;
    isPublic : Bool;
    songCount : Nat;
    likeCount : Nat;
    saveCount : Nat;
    viewCount : Nat;
    createdAt : Timestamp;
    updatedAt : Timestamp;
    collaborationEnabled : Bool;
    inviteCode : ?Text;
  };

  public type Song = {
    id : SongId;
    playlistId : PlaylistId;
    title : Text;
    artist : Text;
    duration : Text;
    orderIndex : Nat;
  };

  public type CreatePlaylistArgs = {
    title : Text;
    description : Text;
    coverImageUrl : Text;
    isPublic : Bool;
  };

  public type UpdatePlaylistArgs = {
    title : Text;
    description : Text;
    coverImageUrl : Text;
    isPublic : Bool;
  };

  public type AddSongArgs = {
    title : Text;
    artist : Text;
    duration : Text;
    orderIndex : Nat;
  };
};
