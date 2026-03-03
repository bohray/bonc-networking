import { useEffect, useState } from "react";
import { api } from "../../../lib/mockApi";
import Section from "../../ui/Section";
import { Button } from "../../ui/Button";

export default function ConnectionsSection({ currentUserId }) {
  const [connected, setConnected] = useState([]);
  const [pending, setPending] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);

    const connectedData = await api.getConnections(currentUserId);
    const pendingRaw = await api.getPendingRequests(currentUserId);

    const pendingData = pendingRaw.map(({ user, connection }) => ({
      ...user,
      connectionId: connection.id,
    }));

    setConnected(connectedData);
    setPending(pendingData);
    setLoading(false);
  };

  useEffect(() => {
    async function fetchData() {
      loadData();
    }

    fetchData();
  }, [currentUserId]);

  if (loading) {
    return <p className="text-center text-slate-400">Loading...</p>;
  }

  return (
    <>
      <Section
        title="Connected"
        items={connected}
        action={(user) => (
          <Button
            onClick={() => api.blockUser(currentUserId, user.id)}
            className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
          >
            Restrict
          </Button>
        )}
      />

      <Section
        title="Pending Requests"
        items={pending}
        action={(user) => (
          <>
            <Button
              onClick={async () => {
                await api.acceptConnection(user.connectionId);
                loadData();
              }}
              className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded"
            >
              Accept
            </Button>
            <Button
              onClick={async () => {
                await api.rejectConnection(user.connectionId);
                loadData();
              }}
              className="bg-slate-700 border border-slate-500 text-white px-3 py-1 rounded"
            >
              Reject
            </Button>
          </>
        )}
      />
    </>
  );
}
