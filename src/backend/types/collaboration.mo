import Common "common";

module {
  public type UserId = Common.UserId;
  public type PlaylistId = Common.PlaylistId;
  public type Timestamp = Common.Timestamp;

  // Result type for collaboration operations
  public type CollabResult = { #ok : Text; #err : Text };

  // Join collaboration result (no payload needed beyond ok/err)
  public type JoinResult = { #ok; #err : Text };
};
