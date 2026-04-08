import Common "common";

module {
  public type UserId = Common.UserId;
  public type PlaylistId = Common.PlaylistId;
  public type NotificationId = Common.NotificationId;
  public type Timestamp = Common.Timestamp;

  // Kind of notification event
  public type NotificationKind = { #like; #follow };

  // Notification record (shared/public type)
  public type Notification = {
    id : NotificationId;
    userId : UserId;
    fromUserId : UserId;
    kind : NotificationKind;
    playlistId : ?PlaylistId;
    timestamp : Timestamp;
    read : Bool;
  };

  // Internal notification with mutable read flag
  public type NotificationInternal = {
    id : NotificationId;
    userId : UserId;
    fromUserId : UserId;
    kind : NotificationKind;
    playlistId : ?PlaylistId;
    timestamp : Timestamp;
    var read : Bool;
  };
};
