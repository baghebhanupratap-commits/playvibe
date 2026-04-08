import Types "../types/notifications";
import Common "../types/common";
import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Array "mo:core/Array";

module {
  public type UserId = Common.UserId;
  public type PlaylistId = Common.PlaylistId;
  public type NotificationId = Common.NotificationId;
  public type NotificationInternal = Types.NotificationInternal;
  public type Notification = Types.Notification;
  public type NotificationKind = Types.NotificationKind;

  /// Convert internal notification to public shared type.
  public func toPublic(n : NotificationInternal) : Notification {
    {
      id = n.id;
      userId = n.userId;
      fromUserId = n.fromUserId;
      kind = n.kind;
      playlistId = n.playlistId;
      timestamp = n.timestamp;
      read = n.read;
    };
  };

  /// Create a new notification and prepend it to the user's list.
  public func createNotification(
    notifications : Map.Map<UserId, List.List<NotificationInternal>>,
    nextId : Common.Counter,
    userId : UserId,
    fromUserId : UserId,
    kind : NotificationKind,
    playlistId : ?PlaylistId,
  ) : () {
    // Don't notify yourself
    if (userId == fromUserId) return;

    let id = nextId.value;
    nextId.value += 1;

    let notif : NotificationInternal = {
      id = id;
      userId = userId;
      fromUserId = fromUserId;
      kind = kind;
      playlistId = playlistId;
      timestamp = Time.now();
      var read = false;
    };

    let userList = switch (notifications.get(userId)) {
      case (?existing) existing;
      case null {
        let fresh = List.empty<NotificationInternal>();
        notifications.add(userId, fresh);
        fresh;
      };
    };
    // Prepend so newest is first — add to end, reverse on read
    userList.add(notif);
  };

  /// Get the last 50 notifications for a user (newest first).
  public func getNotifications(
    notifications : Map.Map<UserId, List.List<NotificationInternal>>,
    userId : UserId,
  ) : [Notification] {
    switch (notifications.get(userId)) {
      case null [];
      case (?userList) {
        let arr = userList.toArray();
        let total = arr.size();
        // Reverse so newest is first
        let reversed = arr.reverse();
        let limit = if (total > 50) 50 else total;
        let sliced = reversed.sliceToArray(0, limit);
        sliced.map<NotificationInternal, Notification>(func(n) { toPublic(n) });
      };
    };
  };

  /// Count unread notifications for a user.
  public func getUnreadCount(
    notifications : Map.Map<UserId, List.List<NotificationInternal>>,
    userId : UserId,
  ) : Nat {
    switch (notifications.get(userId)) {
      case null 0;
      case (?userList) {
        userList.foldLeft<Nat, NotificationInternal>(0, func(acc, n) {
          if (not n.read) acc + 1 else acc
        })
      };
    };
  };

  /// Mark a single notification as read.
  public func markNotificationRead(
    notifications : Map.Map<UserId, List.List<NotificationInternal>>,
    userId : UserId,
    notificationId : NotificationId,
  ) : () {
    switch (notifications.get(userId)) {
      case null {};
      case (?userList) {
        userList.forEach(func(n) {
          if (n.id == notificationId) {
            n.read := true;
          };
        });
      };
    };
  };

  /// Mark all notifications for a user as read.
  public func markAllNotificationsRead(
    notifications : Map.Map<UserId, List.List<NotificationInternal>>,
    userId : UserId,
  ) : () {
    switch (notifications.get(userId)) {
      case null {};
      case (?userList) {
        userList.forEach(func(n) {
          n.read := true;
        });
      };
    };
  };
};
