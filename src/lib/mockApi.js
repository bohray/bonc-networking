import { generateMockData } from "./mock-data";

let state = generateMockData();

function delay(ms = 200) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const api = {
  // User Actions
  getCurrentUserInfo: async () => {
    await delay();
    const userId = state.currentUserId;

    const user = state.users.find((u) => u.id === userId);

    const followersCount = state.follows.filter(
      (f) => f.followingId === userId,
    ).length;

    const followingCount = state.follows.filter(
      (f) => f.followerId === userId,
    ).length;

    const connectedIdsCount = state.connections.filter(
      (c) =>
        (c.userId === userId || c.connectedUserId === userId) &&
        c.status === "accepted",
    ).length;

    return {
      user,
      userId,
      followersCount,
      followingCount,
      connectedIdsCount,
    };
  },

  getUser: async (userId) => {
    await delay();
    return state.users.find((u) => u.id === userId);
  },

  searchUsers: async (query) => {
    await delay();
    const q = query.toLowerCase();
    const currentUserId = state.currentUserId;

    return state.users
      .filter((u) => u.id !== currentUserId)
      .map((u) => {
        const matched =
          u.name.toLowerCase().includes(q) ||
          u.title.toLowerCase().includes(q) ||
          u.bio.toLowerCase().includes(q);

        if (!matched) return null;

        // Find connection status with current user
        const connection = state.connections.find(
          (c) =>
            (c.userId === currentUserId && c.connectedUserId === u.id) ||
            (c.connectedUserId === currentUserId && c.userId === u.id),
        );

        return {
          ...u,
          isFollowing: state.follows.some(
            (f) => f.followerId === currentUserId && f.followingId === u.id,
          ),
          isFavorite: state.favorites.some(
            (f) => f.userId === currentUserId && f.favoriteUserId === u.id,
          ),
          isSubscribed: state.subscriptions.some(
            (s) =>
              s.subscriberId === currentUserId && s.subscribingToId === u.id,
          ),
          connectionStatus: connection?.status || "not connected", // "accepted", "pending", or null
        };
      })
      .filter(Boolean); // remove users that didn’t match
  },

  getUsers: async () => {
    await delay();
    return state.users;
  },

  //   Connection Actions

  getConnections: async (userId) => {
    await delay();
    const connectedIds = state.connections
      .filter(
        (c) =>
          (c.userId === userId || c.connectedUserId === userId) &&
          c.status === "accepted",
      )
      .map((c) => (c.userId === userId ? c.connectedUserId : c.userId));
    return state.users.filter((u) => connectedIds.includes(u.id));
  },

  getPendingRequests: async (userId) => {
    await delay();
    return state.connections
      .filter((c) => c.connectedUserId === userId && c.status === "pending")
      .map((c) => ({
        connection: c,
        user: state.users.find((u) => u.id === c.userId),
      }))
      .filter((item) => item.user);
  },

  getSentRequests: async (userId) => {
    await delay();
    return state.connections
      .filter((c) => c.userId === userId && c.status === "pending")
      .map((c) => ({
        connection: c,
        user: state.users.find((u) => u.id === c.connectedUserId),
      }))
      .filter((item) => item.user);
  },

  sendConnectionRequest: async (userId, targetUserId) => {
    await delay();
    const newConn = {
      id: `conn-${Date.now()}`,
      userId,
      connectedUserId: targetUserId,
      status: "pending",
      createdAt: new Date().toISOString(),
    };
    state.connections.push(newConn);
    return newConn;
  },

  acceptConnection: async (connectionId) => {
    await delay();
    const conn = state.connections.find((c) => c.id === connectionId);
    if (conn) conn.status = "accepted";
    return conn;
  },

  rejectConnection: async (connectionId) => {
    await delay();
    state.connections = state.connections.filter((c) => c.id !== connectionId);
    return true;
  },

  blockUser: async (userId, blockedUserId) => {
    await delay();
    state.connections = [
      ...state.connections.filter(
        (c) =>
          !(
            (c.userId === userId && c.connectedUserId === blockedUserId) ||
            (c.userId === blockedUserId && c.connectedUserId === userId)
          ),
      ),
      {
        id: `conn-${Date.now()}`,
        userId,
        connectedUserId: blockedUserId,
        status: "blocked",
        createdAt: new Date().toISOString(),
      },
    ];
    return true;
  },

  //   Follow Actions

  getFollowers: async (userId) => {
    await delay();
    const followerIds = state.follows
      .filter((f) => f.followingId === userId)
      .map((f) => f.followerId);
    return state.users.filter((u) => followerIds.includes(u.id));
  },

  getFollowing: async (userId) => {
    await delay();
    const followingIds = state.follows
      .filter((f) => f.followerId === userId)
      .map((f) => f.followingId);
    return state.users.filter((u) => followingIds.includes(u.id));
  },

  followUser: async (followerId, followingId) => {
    await delay();
    state.follows.push({
      id: `follow-${Date.now()}`,
      followerId,
      followingId,
      createdAt: new Date().toISOString(),
    });
    return true;
  },

  unfollowUser: async (followerId, followingId) => {
    await delay();
    state.follows = state.follows.filter(
      (f) => !(f.followerId === followerId && f.followingId === followingId),
    );
    return true;
  },

  //   Favourites Action
  getFavorites: async (userId) => {
    await delay();
    const favIds = state.favorites
      .filter((f) => f.userId === userId)
      .map((f) => f.favoriteUserId);
    return state.users.filter((u) => favIds.includes(u.id));
  },

  addFavorite: async (userId, favoriteUserId) => {
    await delay();
    state.favorites.push({
      id: `fav-${Date.now()}`,
      userId,
      favoriteUserId,
      createdAt: new Date().toISOString(),
    });
    return true;
  },

  removeFavorite: async (userId, favoriteUserId) => {
    await delay();
    state.favorites = state.favorites.filter(
      (f) => !(f.userId === userId && f.favoriteUserId === favoriteUserId),
    );
    return true;
  },

  // Subscription Actions

  getSubscriptions: async (userId) => {
    await delay();
    const subIds = state.subscriptions
      .filter((s) => s.subscriberId === userId)
      .map((s) => s.subscribingToId);
    return state.users.filter((u) => subIds.includes(u.id));
  },

  getSubscribers: async (userId) => {
    await delay();
    const subIds = state.subscriptions
      .filter((s) => s.subscribingToId === userId)
      .map((s) => s.subscriberId);
    return state.users.filter((u) => subIds.includes(u.id));
  },

  subscribe: async (subscriberId, subscribingToId) => {
    await delay();
    state.subscriptions.push({
      id: `sub-${Date.now()}`,
      subscriberId,
      subscribingToId,
      createdAt: new Date().toISOString(),
    });
    return true;
  },

  unsubscribe: async (subscriberId, subscribingToId) => {
    await delay();
    state.subscriptions = state.subscriptions.filter(
      (s) =>
        !(
          s.subscriberId === subscriberId &&
          s.subscribingToId === subscribingToId
        ),
    );
    return true;
  },

  // Group Actions

  getUserGroups: async (userId) => {
    await delay();

    const userGroups = state.groups.filter((g) => g.members.includes(userId));

    return userGroups.map((group) => {
      const groupMembers = state.users.filter((u) =>
        group.members.includes(u.id),
      );
      const addableUsers = state.users.filter(
        (u) => !group.members.includes(u.id),
      );
      const isOwner = group.createdBy === userId;

      return {
        ...group,
        groupMembers,
        addableUsers,
        isOwner,
      };
    });
  },

  createGroup: async (name, description, createdBy) => {
    await delay();
    const newGroup = {
      id: `group-${Date.now()}`,
      name,
      description,
      createdBy,
      members: [createdBy],
      createdAt: new Date().toISOString(),
    };
    state.groups.push(newGroup);
    return newGroup;
  },

  addUserToGroup: async (groupId, userId) => {
    await delay();
    state.groups = state.groups.map((g) =>
      g.id === groupId && !g.members.includes(userId)
        ? { ...g, members: [...g.members, userId] }
        : g,
    );
    return true;
  },

  removeUserFromGroup: async (groupId, userId) => {
    await delay();
    state.groups = state.groups.map((g) =>
      g.id === groupId
        ? { ...g, members: g.members.filter((m) => m !== userId) }
        : g,
    );
    return true;
  },
};
