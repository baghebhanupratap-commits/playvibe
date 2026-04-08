import Types "../types/collaboration";
import PlaylistTypes "../types/playlists";
import UserTypes "../types/users";
import Map "mo:core/Map";
import Set "mo:core/Set";
import Time "mo:core/Time";
import Array "mo:core/Array";
import Text "mo:core/Text";

module {
  public type PlaylistId = PlaylistTypes.PlaylistId;
  public type UserId = UserTypes.UserId;
  public type CollabResult = Types.CollabResult;
  public type JoinResult = Types.JoinResult;
  public type User = UserTypes.User;

  // Build a simple pseudo-random invite code from a seed
  func generateCode(seed : Int) : Text {
    let chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
    let charsArr = chars.toArray();
    let lenInt : Int = charsArr.size(); // 56
    var s = seed;
    var code = "";
    var i = 0;
    while (i < 8) {
      s := (s * 1664525 + 1013904223) % 2147483647;
      let sPos : Int = if (s < 0) -s else s;
      let idxInt : Int = sPos % lenInt;
      let idx : Nat = idxInt.toNat();
      code := code # Text.fromChar(charsArr[idx]);
      i += 1;
    };
    code
  };

  // Helper: build public User from UserInternal
  func toPublicUser(u : UserTypes.UserInternal) : User {
    {
      id = u.id;
      displayName = u.displayName;
      bio = u.bio;
      avatarUrl = u.avatarUrl;
      followerCount = u.followerCount;
      followingCount = u.followingCount;
      createdAt = u.createdAt;
    };
  };

  /// Enable collaboration on a playlist and generate an invite code.
  /// Returns #ok(inviteCode) or #err if caller is not the owner.
  public func enableCollaboration(
    playlists : Map.Map<PlaylistId, PlaylistTypes.PlaylistInternal>,
    collaborators : Map.Map<PlaylistId, Set.Set<UserId>>,
    playlistId : PlaylistId,
    caller : UserId,
  ) : CollabResult {
    switch (playlists.get(playlistId)) {
      case null #err("Playlist not found");
      case (?pl) {
        if (pl.creatorId != caller) return #err("Not the playlist owner");
        let seed = Time.now() + playlistId.toInt();
        let code = generateCode(seed);
        pl.collaborationEnabled := true;
        pl.inviteCode := ?code;
        // Ensure collaborators set exists
        switch (collaborators.get(playlistId)) {
          case null { collaborators.add(playlistId, Set.empty<UserId>()) };
          case (?_) {};
        };
        #ok(code)
      };
    };
  };

  /// Add caller as a collaborator via invite code.
  /// Returns #ok or #err if code is invalid or playlist not found.
  public func joinCollaboration(
    playlists : Map.Map<PlaylistId, PlaylistTypes.PlaylistInternal>,
    collaborators : Map.Map<PlaylistId, Set.Set<UserId>>,
    inviteCode : Text,
    caller : UserId,
  ) : JoinResult {
    // Find playlist with this invite code
    var found : ?PlaylistTypes.PlaylistInternal = null;
    playlists.forEach(func(_id, pl) {
      switch (pl.inviteCode) {
        case (?code) {
          if (code == inviteCode) {
            found := ?pl;
          };
        };
        case null {};
      };
    });
    switch (found) {
      case null #err("Invalid invite code");
      case (?pl) {
        if (not pl.collaborationEnabled) return #err("Collaboration not enabled");
        if (pl.creatorId == caller) return #err("You are the owner");
        let colSet = switch (collaborators.get(pl.id)) {
          case (?s) s;
          case null {
            let fresh = Set.empty<UserId>();
            collaborators.add(pl.id, fresh);
            fresh;
          };
        };
        colSet.add(caller);
        #ok
      };
    };
  };

  /// Get list of collaborator User records for a playlist.
  public func getCollaborators(
    playlists : Map.Map<PlaylistId, PlaylistTypes.PlaylistInternal>,
    collaborators : Map.Map<PlaylistId, Set.Set<UserId>>,
    users : Map.Map<UserId, UserTypes.UserInternal>,
    playlistId : PlaylistId,
    caller : UserId,
  ) : [User] {
    switch (playlists.get(playlistId)) {
      case null [];
      case (?pl) {
        // Only owner or collaborators can view the list
        let callerIsOwner = pl.creatorId == caller;
        let callerIsCollab = switch (collaborators.get(playlistId)) {
          case null false;
          case (?s) s.contains(caller);
        };
        if (not callerIsOwner and not callerIsCollab) return [];
        switch (collaborators.get(playlistId)) {
          case null [];
          case (?colSet) {
            let result : [UserId] = colSet.toArray();
            result.filterMap<UserId, User>(func(uid) {
              switch (users.get(uid)) {
                case null null;
                case (?u) ?toPublicUser(u);
              }
            })
          };
        };
      };
    };
  };

  /// Remove a specific collaborator from a playlist.
  /// Only the playlist owner may do this.
  public func removeCollaborator(
    playlists : Map.Map<PlaylistId, PlaylistTypes.PlaylistInternal>,
    collaborators : Map.Map<PlaylistId, Set.Set<UserId>>,
    playlistId : PlaylistId,
    userId : UserId,
    caller : UserId,
  ) : JoinResult {
    switch (playlists.get(playlistId)) {
      case null #err("Playlist not found");
      case (?pl) {
        if (pl.creatorId != caller) return #err("Not the playlist owner");
        switch (collaborators.get(playlistId)) {
          case null #err("No collaborators on this playlist");
          case (?colSet) {
            if (not colSet.contains(userId)) return #err("User is not a collaborator");
            colSet.remove(userId);
            #ok
          };
        };
      };
    };
  };

  /// Check if a user is a collaborator on a playlist.
  public func isCollaborator(
    collaborators : Map.Map<PlaylistId, Set.Set<UserId>>,
    playlistId : PlaylistId,
    userId : UserId,
  ) : Bool {
    switch (collaborators.get(playlistId)) {
      case null false;
      case (?s) s.contains(userId);
    };
  };
};
