import NotifLib "../lib/notifications";
import NotifTypes "../types/notifications";
import Common "../types/common";
import Map "mo:core/Map";
import List "mo:core/List";

mixin (
  notifications : Map.Map<Common.UserId, List.List<NotifTypes.NotificationInternal>>,
) {
  /// Get the last 50 notifications for the caller.
  public query ({ caller }) func getNotifications() : async [NotifTypes.Notification] {
    NotifLib.getNotifications(notifications, caller);
  };

  /// Get the count of unread notifications for the caller.
  public query ({ caller }) func getUnreadCount() : async Nat {
    NotifLib.getUnreadCount(notifications, caller);
  };

  /// Mark a specific notification as read.
  public shared ({ caller }) func markNotificationRead(id : Common.NotificationId) : async () {
    NotifLib.markNotificationRead(notifications, caller, id);
  };

  /// Mark all notifications for the caller as read.
  public shared ({ caller }) func markAllNotificationsRead() : async () {
    NotifLib.markAllNotificationsRead(notifications, caller);
  };
};
