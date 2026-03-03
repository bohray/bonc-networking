import { useState } from "react";
import { api } from "../../lib/mockApi";
import { Button } from "../ui/Button";

const initialFormState = { name: "", description: "" };
export default function CreateGroupModal({ currentUserId, onGroupCreated }) {
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(initialFormState);
  const [loading, setLoading] = useState(false);

  const inputs = [
    { name: "name", placeholder: "Group name" },
    { name: "description", placeholder: "Description" },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCreate = async () => {
    if (!form.name.trim()) return;
    setLoading(true);

    const newGroup = await api.createGroup({
      name: form.name,
      description: form.description,
      createdBy: currentUserId,
      members: [currentUserId],
    });

    setLoading(false);
    onGroupCreated(newGroup);
    setForm(initialFormState);
    setShowModal(false);
  };

  return (
    <>
      <Button
        onClick={() => setShowModal(true)}
        className="bg-linear-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white font-semibold px-4 py-2 rounded-lg"
      >
        Create Group
      </Button>

      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <form
            className="bg-slate-800 p-6 rounded-lg w-full max-w-md space-y-4 relative"
            onSubmit={(e) => {
              e.preventDefault();
              handleCreate();
            }}
          >
            <h3 className="text-lg font-bold text-white">Create New Group</h3>

            {inputs.map((input) => (
              <input
                key={input.name}
                name={input.name}
                placeholder={input.placeholder}
                value={form[input.name]}
                onChange={handleChange}
                required
                className="w-full p-2 rounded bg-slate-700 border border-slate-500 text-white placeholder:text-slate-400"
              />
            ))}

            <div className="flex gap-3">
              <Button
                type="submit"
                disabled={loading}
                className="flex-1 bg-linear-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white font-semibold p-2 rounded disabled:opacity-50"
              >
                {loading ? "Creating..." : "Create"}
              </Button>
              <Button
                type="button"
                onClick={() => setShowModal(false)}
                className="flex-1 bg-slate-700 hover:bg-slate-600 text-white p-2 rounded"
              >
                Cancel
              </Button>
            </div>

            <Button
              type="button"
              className="absolute top-2 right-2 text-white text-xl font-bold"
              onClick={() => setShowModal(false)}
            >
              ×
            </Button>
          </form>
        </div>
      )}
    </>
  );
}
