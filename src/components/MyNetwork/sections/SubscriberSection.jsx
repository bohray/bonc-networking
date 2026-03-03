import { useEffect, useState } from "react";
import { api } from "../../../lib/mockApi";
import Section from "../../ui/Section";
import { Button } from "../../ui/Button";

export default function SubscribersSection({ currentUserId }) {
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    const data = await api.getSubscribers(currentUserId);
    setSubscribers(data);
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
    <Section
      title="My Subscribers"
      items={subscribers}
      action={() => (
        <Button className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded">
          View Profile
        </Button>
      )}
    />
  );
}
