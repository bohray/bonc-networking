import { useState } from "react";
import { Button } from "./Button";
import { cn } from "../../lib/utils";

export default function Section({ title, items, action }) {
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <div className="space-y-4 mt-6">
      <h3 className="text-lg font-bold text-white border-b-2 border-blue-500 pb-2">
        {title} ({items.length})
      </h3>

      {items.length === 0 ? (
        <p className="text-slate-400 py-6 text-center">No data available</p>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {items.map((user) => (
              <Button
                key={user.id}
                onClick={() =>
                  setSelectedUser(selectedUser === user ? null : user)
                }
                className="p-4 bg-slate-700 border border-slate-600 rounded-lg text-left hover:bg-slate-600"
              >
                <div className="flex gap-3 items-center">
                  <div className="text-3xl">{user.avatar}</div>
                  <div>
                    <p className="text-white font-semibold">{user.name}</p>
                    <p className="text-slate-300 text-sm">{user.title}</p>
                  </div>
                </div>
              </Button>
            ))}
          </div>

          <div
            className={cn(
              "overflow-hidden transition-all duration-300 ease-in-out",
              selectedUser
                ? "max-h-125 opacity-100 translate-y-0 mt-4"
                : "max-h-0 opacity-0 -translate-y-2",
            )}
          >
            <div className="bg-slate-800 p-6 rounded-lg">
              <div className="flex gap-6 items-start">
                <div className="text-6xl">{selectedUser?.avatar}</div>

                <div className="flex-1">
                  <h4 className="text-xl font-bold text-white">
                    {selectedUser?.name}
                  </h4>

                  <p className="text-slate-300">{selectedUser?.bio}</p>

                  {action && selectedUser && (
                    <div className="mt-3 flex gap-2">
                      {action(selectedUser)}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
