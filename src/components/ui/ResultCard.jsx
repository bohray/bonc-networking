import { useState } from "react";
import { api } from "../../lib/mockApi";
import { Button } from "./Button";
import { cn } from "../../lib/utils";

export default function ResultCard({ user: initialUser, currentUserId }) {
  const [user, setUser] = useState(initialUser);

  const toggleFollow = async () => {
    if (user.isFollowing) {
      await api.unfollowUser(currentUserId, user.id);
    } else {
      await api.followUser(currentUserId, user.id);
    }
    setUser((prev) => ({ ...prev, isFollowing: !prev.isFollowing }));
  };

  const toggleFavorite = async () => {
    if (user.isFavorite) {
      await api.removeFavorite(currentUserId, user.id);
    } else {
      await api.addFavorite(currentUserId, user.id);
    }
    setUser((prev) => ({ ...prev, isFavorite: !prev.isFavorite }));
  };

  const toggleSubscribe = async () => {
    if (user.isSubscribed) {
      await api.unsubscribe(currentUserId, user.id);
    } else {
      await api.subscribe(currentUserId, user.id);
    }
    setUser((prev) => ({ ...prev, isSubscribed: !prev.isSubscribed }));
  };

  const handleConnect = async () => {
    if (!user.connectionStatus) {
      await api.sendConnectionRequest(currentUserId, user.id);
      setUser((prev) => ({ ...prev, connectionStatus: "pending" }));
    }
  };

  let connectionText;

  switch (user.connectionStatus) {
    case "accepted":
      connectionText = "✓ Connected";
      break;
    case "pending":
      connectionText = "Pending";
      break;
    default:
      connectionText = "Connect";
      break;
  }

  return (
    <div className="p-6 bg-linear-to-r from-slate-700 to-slate-600 border border-slate-600 hover:border-blue-500 transition-all duration-200 rounded-lg">
      <div className="flex flex-col lg:flex-row items-start justify-between gap-6">
        {/* Avatar & Info */}
        <div className="flex items-center gap-6 flex-1">
          <div className="text-5xl bg-linear-to-br from-blue-400 to-cyan-400 p-2 rounded-lg">
            {user.avatar}
          </div>
          <div>
            <h3 className="font-bold text-lg text-white">{user.name}</h3>
            <p className="text-sm text-slate-300">{user.title}</p>
            <p className="text-sm text-slate-400 mt-2">{user.bio}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3 w-full lg:min-w-max">
          <div className="flex gap-2 flex-wrap lg:justify-end">
            <Button
              onClick={toggleFollow}
              className={cn(
                "px-4 py-2 rounded-md text-white",
                user.isFollowing
                  ? "bg-blue-600 hover:bg-blue-700"
                  : "bg-slate-600 hover:bg-slate-500",
              )}
            >
              {user.isFollowing ? "Following" : "✓ Follow"}
            </Button>

            <Button
              onClick={toggleFavorite}
              className={cn(
                "px-4 py-1 rounded-md text-white",
                user.isFavorite
                  ? "bg-yellow-600 hover:bg-yellow-700"
                  : "bg-slate-700 hover:bg-slate-500",
              )}
            >
              {user.isFavorite ? "★" : "☆"}
            </Button>

            <Button
              onClick={toggleSubscribe}
              className={cn(
                "px-4 py-1 rounded-md text-white",
                user.isSubscribed
                  ? "bg-purple-600 hover:bg-purple-700"
                  : "bg-slate-600 hover:bg-slate-500",
              )}
            >
              {user.isSubscribed ? "Subscribed" : "Sub"}
            </Button>
          </div>

          <Button
            onClick={handleConnect}
            disabled={user.connectionStatus === "pending"}
            className={cn(
              "px-4 py-1 rounded-md bg-linear-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white font-semibold",
              user.connectionStatus === "pending" &&
                "opacity-70 cursor-not-allowed",
            )}
          >
            {connectionText}
          </Button>
        </div>
      </div>
    </div>
  );
}
