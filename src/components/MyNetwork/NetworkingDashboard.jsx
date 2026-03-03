import { useState } from "react";
import SocialSection from "./sections/SocialSection";
import ConnectionsSection from "./sections/ConnectionSection";
import FollowersSection from "./sections/FollowerSection";
import SubscribersSection from "./sections/SubscriberSection";
import { Button } from "../ui/Button";
import { cn } from "../../lib/utils";

export function NetworkingDashboard({ currentUserId }) {
  const [active, setActive] = useState("connections");

  const tabs = [
    { key: "connections", label: "Connections" },
    { key: "followers", label: "Followers" },
    { key: "social", label: "Social" },
    { key: "subscribers", label: "Subscribers" },
  ];

  const renderActive = () => {
    switch (active) {
      case "connections":
        return <ConnectionsSection currentUserId={currentUserId} />;
      case "followers":
        return <FollowersSection currentUserId={currentUserId} />;
      case "social":
        return <SocialSection currentUserId={currentUserId} />;
      case "subscribers":
        return <SubscribersSection currentUserId={currentUserId} />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-8">
      {/* Topbar */}
      <div className="border-b">
        <div className="flex gap-6 flex-wrap lg:px-4">
          {tabs.map((tab) => (
            <Button
              key={tab.key}
              onClick={() => setActive(tab.key)}
              className={cn(
                "relative py-4 font-semibold group",
                active === tab.key
                  ? "text-white"
                  : "text-slate-400 hover:text-white",
              )}
            >
              {tab.label}
              <span
                className={cn(
                  "absolute bottom-0 left-0 w-full h-1 bg-blue-500 rounded-full origin-left transition-transform duration-300 ease-in-out",
                  active === tab.key
                    ? "scale-x-100"
                    : "scale-x-0 group-hover:scale-x-100",
                )}
              />
            </Button>
          ))}
        </div>
      </div>

      {renderActive()}
    </div>
  );
}
