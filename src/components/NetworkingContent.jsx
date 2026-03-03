import React, { useEffect, useState } from "react";
import { UserSearch } from "./UserSearch";
import { NetworkingDashboard } from "./MyNetwork/NetworkingDashboard";
import { Groups } from "./Groups/Groups";
import { api } from "../lib/mockApi";
import { Button } from "./ui/Button";
import { cn } from "../lib/utils";

export default function NetworkingContent() {
  const [activeTab, setActiveTab] = useState("search");
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    async function fetchdata() {
      const userInfo = await api.getCurrentUserInfo();
      setUserData(userInfo);
    }

    fetchdata();
  }, []);

  const currentUser = userData?.user;
  const userId = userData?.userId;
  const userStats = [
    { label: "Followers", value: userData?.followersCount },
    { label: "Following", value: userData?.followingCount },
    { label: "Connections", value: userData?.connectedIdsCount },
  ];

  const tabComponents = {
    search: <UserSearch currentUserId={userId} />,
    dashboard: <NetworkingDashboard currentUserId={userId} />,
    groups: <Groups currentUserId={userId} />,
  };

  const headers = [
    { id: "search", label: "Discover" },
    { id: "dashboard", label: "My Network" },
    { id: "groups", label: "Groups" },
  ];

  return (
    <div className="min-h-screen w-full bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 ">
      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-12 bg-linear-to-r from-slate-800 to-slate-700 rounded-2xl shadow-2xl p-8 border border-slate-600">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 mb-6">
            {/* User Info */}
            <div className="flex items-center gap-6 flex-1">
              <div className="text-6xl bg-linear-to-br from-blue-400 to-cyan-400 p-3 rounded-2xl">
                {currentUser?.avatar}
              </div>
              <div>
                <h1 className="text-4xl font-bold text-white">
                  {currentUser?.name}
                </h1>
                <p className="text-slate-300 text-lg">{currentUser?.title}</p>
              </div>
            </div>

            {/* Header Navigation */}
            <div className="flex gap-2 flex-wrap">
              {headers.map((item) => (
                <Button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={cn(
                    "px-6 py-3 rounded-lg font-semibold whitespace-nowrap",
                    activeTab === item.id
                      ? "bg-linear-to-r from-blue-600 to-cyan-600 text-white shadow-lg"
                      : "bg-slate-700 text-slate-200 hover:bg-slate-600",
                  )}
                >
                  {item.label}
                </Button>
              ))}
            </div>
          </div>
          <p className="text-slate-300 text-lg">{currentUser?.bio}</p>
          <div className="flex flex-wrap mt-4 lg:mt-0 gap-2 text-slate-300 text-sm">
            {userStats.map((stat, idx, arr) => (
              <React.Fragment key={stat.label}>
                <p>
                  {stat.value ?? 0} {stat.label}
                </p>
                {idx < arr.length - 1 && <span className="mx-1">•</span>}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="p-8 bg-slate-800 border border-slate-700 shadow-2xl rounded-2xl">
          {tabComponents[activeTab]}
        </div>
      </div>
    </div>
  );
}
