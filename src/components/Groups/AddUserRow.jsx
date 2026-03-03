import { Button } from "../ui/Button";

export function AddUserRow({ user, groupId, addUser }) {
  return (
    <div className="flex items-center justify-between p-3 bg-slate-800 rounded-lg">
      <div className="flex items-center gap-3">
        <span className="text-2xl">{user.avatar}</span>
        <div>
          <p className="text-sm font-semibold text-white">{user.name}</p>
          <p className="text-xs text-slate-400">{user.title}</p>
        </div>
      </div>
      <Button
        onClick={() => addUser(groupId, user.id)}
        className="p-2 shadow rounded-lg text-sm font-semibold bg-linear-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white"
      >
        Add
      </Button>
    </div>
  );
}
