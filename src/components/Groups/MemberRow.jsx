import { Button } from "../ui/Button";

export function MemberRow({
  member,
  isOwner,
  groupId,
  removeUser,
  currentUserId,
}) {
  return (
    <div className="flex items-center justify-between p-3 bg-slate-800 rounded-lg">
      <div className="flex items-center gap-3">
        <span className="text-2xl">{member.avatar}</span>
        <div>
          <p className="text-sm font-semibold text-white">{member.name}</p>
          <p className="text-xs text-slate-400">{member.title}</p>
        </div>
      </div>
      {isOwner && member.id !== currentUserId && (
        <Button
          onClick={() => removeUser(groupId, member.id)}
          className="px-3 py-2 shadow rounded-lg text-sm font-semibold bg-red-600 hover:bg-red-700 text-white"
        >
          Remove
        </Button>
      )}
    </div>
  );
}
