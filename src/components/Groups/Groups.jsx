import { useState, useEffect } from "react";
import { api } from "../../lib/mockApi";
import GroupMemberCard from "./GroupMemberCard";
import CreateGroupModal from "./CreateGroupModal";

export function Groups({ currentUserId }) {
  const [groups, setGroups] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const data = await api.getUserGroups(currentUserId);
      setGroups(data);
    }
    fetchData();
  }, [currentUserId]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex gap-2 justify-between items-center">
        <h3 className="text-2xl font-bold text-white border-b-2 border-blue-500 pb-3 flex-1">
          My Groups{" "}
          <span className="text-blue-300 text-base">({groups.length})</span>
        </h3>
        <CreateGroupModal />
      </div>

      {/* Groups List */}
      <div className="space-y-4">
        {groups.map((group) => (
          <GroupMemberCard
            key={group.id}
            group={group}
            currentUserId={currentUserId}
          />
        ))}

        {groups.length === 0 && (
          <p className="text-slate-400 text-center py-12 text-lg">
            No groups yet. Create one to get started!
          </p>
        )}
      </div>
    </div>
  );
}
