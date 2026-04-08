import UserTypes "../types/users";
import NotifTypes "../types/notifications";
import Common "../types/common";
import UserLib "../lib/users";
import Map "mo:core/Map";
import Set "mo:core/Set";
import List "mo:core/List";
import Principal "mo:core/Principal";

mixin (
  users : Map.Map<UserTypes.UserId, UserTypes.UserInternal>,
  follows : Map.Map<UserTypes.UserId, Set.Set<UserTypes.UserId>>,
  notifications : Map.Map<UserTypes.UserId, List.List<NotifTypes.NotificationInternal>>,
  nextNotificationId : Common.Counter,
) {
  // Get the calling user's profile (auto-creates if first visit)
  public shared ({ caller }) func getMyProfile() : async UserTypes.User {
    if (caller.isAnonymous()) return {
      id = caller; displayName = ""; bio = ""; avatarUrl = "";
      followerCount = 0; followingCount = 0; createdAt = 0;
    };
    UserLib.getOrCreateUser(users, caller);
  };

  // Get any user's public profile
  public query func getUserProfile(userId : UserTypes.UserId) : async ?UserTypes.User {
    UserLib.getUser(users, userId);
  };

  // Update the calling user's profile
  public shared ({ caller }) func updateProfile(
    displayName : Text,
    bio : Text,
    avatarUrl : Text,
  ) : async Bool {
    // Auto-create profile if needed, then update
    ignore UserLib.getOrCreateUser(users, caller);
    UserLib.updateProfile(users, caller, displayName, bio, avatarUrl);
  };

  // Follow another user (also creates a follow notification for the target)
  public shared ({ caller }) func followUser(targetId : UserTypes.UserId) : async Bool {
    UserLib.follow(users, follows, notifications, nextNotificationId, caller, targetId);
  };

  // Unfollow a user
  public shared ({ caller }) func unfollowUser(targetId : UserTypes.UserId) : async Bool {
    UserLib.unfollow(users, follows, caller, targetId);
  };

  // Check if caller follows a specific user
  public query ({ caller }) func isFollowingUser(targetId : UserTypes.UserId) : async Bool {
    UserLib.isFollowing(follows, caller, targetId);
  };

  // Get followers of a user
  public query func getFollowers(userId : UserTypes.UserId) : async [UserTypes.User] {
    UserLib.getFollowers(follows, users, userId);
  };

  // Get users that a user is following
  public query func getFollowing(userId : UserTypes.UserId) : async [UserTypes.User] {
    UserLib.getFollowing(follows, users, userId);
  };
};
