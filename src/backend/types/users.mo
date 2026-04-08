import Common "common";

module {
  public type UserId = Common.UserId;
  public type Timestamp = Common.Timestamp;

  // Internal type with mutable fields
  public type UserInternal = {
    id : UserId;
    var displayName : Text;
    var bio : Text;
    var avatarUrl : Text;
    var followerCount : Nat;
    var followingCount : Nat;
    var createdAt : Timestamp;
  };

  // Public (shared) type for API boundary
  public type User = {
    id : UserId;
    displayName : Text;
    bio : Text;
    avatarUrl : Text;
    followerCount : Nat;
    followingCount : Nat;
    createdAt : Timestamp;
  };
};
