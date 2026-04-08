import Types "../types/users";
import NotifTypes "../types/notifications";
import Common "../types/common";
import Map "mo:core/Map";
import Set "mo:core/Set";
import List "mo:core/List";
import Time "mo:core/Time";

module {
  public type UserInternal = Types.UserInternal;
  public type User = Types.User;
  public type UserId = Types.UserId;

  public func toPublic(self : UserInternal) : User {
    {
      id = self.id;
      displayName = self.displayName;
      bio = self.bio;
      avatarUrl = self.avatarUrl;
      followerCount = self.followerCount;
      followingCount = self.followingCount;
      createdAt = self.createdAt;
    };
  };

  public func getUser(users : Map.Map<UserId, UserInternal>, userId : UserId) : ?User {
    switch (users.get(userId)) {
      case (?u) ?toPublic(u);
      case null null;
    };
  };

  public func getOrCreateUser(users : Map.Map<UserId, UserInternal>, userId : UserId) : User {
    switch (users.get(userId)) {
      case (?u) toPublic(u);
      case null {
        let newUser : UserInternal = {
          id = userId;
          var displayName = "";
          var bio = "";
          var avatarUrl = "";
          var followerCount = 0;
          var followingCount = 0;
          var createdAt = Time.now();
        };
        users.add(userId, newUser);
        toPublic(newUser);
      };
    };
  };

  public func updateProfile(
    users : Map.Map<UserId, UserInternal>,
    caller : UserId,
    displayName : Text,
    bio : Text,
    avatarUrl : Text,
  ) : Bool {
    switch (users.get(caller)) {
      case null false;
      case (?u) {
        u.displayName := displayName;
        u.bio := bio;
        u.avatarUrl := avatarUrl;
        true;
      };
    };
  };

  public func follow(
    users : Map.Map<UserId, UserInternal>,
    follows : Map.Map<UserId, Set.Set<UserId>>,
    notifications : Map.Map<UserId, List.List<NotifTypes.NotificationInternal>>,
    nextNotificationId : Common.Counter,
    caller : UserId,
    targetId : UserId,
  ) : Bool {
    if (caller == targetId) return false;
    // Ensure both users exist
    ignore getOrCreateUser(users, caller);
    ignore getOrCreateUser(users, targetId);

    let callerFollows = switch (follows.get(caller)) {
      case (?s) s;
      case null {
        let fresh = Set.empty<UserId>();
        follows.add(caller, fresh);
        fresh;
      };
    };

    if (callerFollows.contains(targetId)) return false; // already following

    callerFollows.add(targetId);
    // Update follower/following counts
    switch (users.get(caller)) {
      case (?u) u.followingCount += 1;
      case null {};
    };
    switch (users.get(targetId)) {
      case (?u) u.followerCount += 1;
      case null {};
    };

    // Create follow notification for the target user
    let notifId = nextNotificationId.value;
    nextNotificationId.value += 1;
    let notif : NotifTypes.NotificationInternal = {
      id = notifId;
      userId = targetId;
      fromUserId = caller;
      kind = #follow;
      playlistId = null;
      timestamp = Time.now();
      var read = false;
    };
    let notifList = switch (notifications.get(targetId)) {
      case (?existing) existing;
      case null {
        let fresh = List.empty<NotifTypes.NotificationInternal>();
        notifications.add(targetId, fresh);
        fresh;
      };
    };
    notifList.add(notif);
    true;
  };

  public func unfollow(
    users : Map.Map<UserId, UserInternal>,
    follows : Map.Map<UserId, Set.Set<UserId>>,
    caller : UserId,
    targetId : UserId,
  ) : Bool {
    switch (follows.get(caller)) {
      case null false;
      case (?callerFollows) {
        if (not callerFollows.contains(targetId)) {
          false; // not following
        } else {
          callerFollows.remove(targetId);
          // Update counts
          switch (users.get(caller)) {
            case (?callerUser) {
              if (callerUser.followingCount > 0) callerUser.followingCount -= 1;
            };
            case null {};
          };
          switch (users.get(targetId)) {
            case (?target) {
              if (target.followerCount > 0) target.followerCount -= 1;
            };
            case null {};
          };
          true;
        };
      };
    };
  };

  public func isFollowing(
    follows : Map.Map<UserId, Set.Set<UserId>>,
    caller : UserId,
    targetId : UserId,
  ) : Bool {
    switch (follows.get(caller)) {
      case null false;
      case (?callerFollows) callerFollows.contains(targetId);
    };
  };

  public func getFollowers(
    follows : Map.Map<UserId, Set.Set<UserId>>,
    users : Map.Map<UserId, UserInternal>,
    userId : UserId,
  ) : [User] {
    // Collect all users who follow userId
    let result = List.empty<User>();
    follows.forEach(func(followerId, followingSet) {
      if (followingSet.contains(userId)) {
        switch (users.get(followerId)) {
          case (?u) result.add(toPublic(u));
          case null {};
        };
      };
    });
    result.toArray();
  };

  public func getFollowing(
    follows : Map.Map<UserId, Set.Set<UserId>>,
    users : Map.Map<UserId, UserInternal>,
    userId : UserId,
  ) : [User] {
    switch (follows.get(userId)) {
      case null [];
      case (?followingSet) {
        let result = List.empty<User>();
        followingSet.forEach(func(followedId) {
          switch (users.get(followedId)) {
            case (?u) result.add(toPublic(u));
            case null {};
          };
        });
        result.toArray();
      };
    };
  };
};
