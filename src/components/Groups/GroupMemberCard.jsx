import { useState } from "react";
import { AddUserRow } from "./AddUserRow";
import { MemberRow } from "./MemberRow";
import { api } from "../../lib/mockApi";

export default function GroupMemberCard({ group, currentUserId }) {
  const [selectedGroup, setSelectedGroup] = useState(false);
  const [groupMembers, setGroupMembers] = useState(group.groupMembers);
  const [addableUsers, setAddableUsers] = useState(group.addableUsers);

  const toggleSelectedGroup = () => {
    setSelectedGroup(!selectedGroup);
  };

  const handleAddUser = async (groupId, userId) => {
    await api.addUserToGroup(groupId, userId);
    const addedUser = addableUsers.find((u) => u.id === userId);
    if (!addedUser) return;

    setGroupMembers((prev) => [...prev, addedUser]);
    setAddableUsers((prev) => prev.filter((u) => u.id !== userId));
  };

  const handleRemoveUser = async (groupId, userId) => {
    await api.removeUserFromGroup(groupId, userId);
    const removedUser = groupMembers.find((u) => u.id === userId);
    if (!removedUser) return;

    setGroupMembers((prev) => prev.filter((u) => u.id !== userId));
    setAddableUsers((prev) => [...prev, removedUser]);
  };

  return (
    <div className="p-6 bg-linear-to-r from-slate-700 to-slate-600 border border-slate-600 hover:border-blue-500 transition-all duration-200 rounded-lg">
      {/* Only header toggles the group */}
      <div
        className="flex justify-between items-start cursor-pointer"
        onClick={toggleSelectedGroup}
      >
        <div>
          <h4 className="font-bold text-lg text-white">{group.name}</h4>
          <p className="text-sm text-slate-300 mt-1">{group.description}</p>
          <p className="text-xs text-slate-400 mt-3">
            {group.members.length} members
          </p>
        </div>
        <span className="text-sm bg-linear-to-r from-blue-600 to-cyan-600 text-white px-3 py-1 rounded-full font-semibold">
          {group.members.length}
        </span>
      </div>

      {selectedGroup && (
        <div className="mt-6 space-y-4 border-t border-slate-500 pt-6">
          {/* Members */}
          <h5 className="font-bold text-white">Members</h5>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {groupMembers.map((member) => (
              <MemberRow
                key={member.id}
                member={member}
                isOwner={group.isOwner}
                groupId={group.id}
                removeUser={handleRemoveUser}
                currentUserId={currentUserId}
              />
            ))}
          </div>

          {/* Add Members */}
          {group.isOwner && addableUsers.length > 0 && (
            <>
              <h5 className="font-bold text-white mt-6">Add Members</h5>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {addableUsers.map((user) => (
                  <AddUserRow
                    key={user.id}
                    user={user}
                    groupId={group.id}
                    addUser={handleAddUser}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
