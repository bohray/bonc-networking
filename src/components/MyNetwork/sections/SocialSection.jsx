import { useEffect, useState } from "react";
import { api } from "../../../lib/mockApi";
import Section from "../../ui/Section";
import { Button } from "../../ui/Button";

export default function SocialSection({ currentUserId }) {
  const [favorites, setFavorites] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);

    const favData = await api.getFavorites(currentUserId);
    const subData = await api.getSubscriptions(currentUserId);

    setFavorites(favData);
    setSubscriptions(subData);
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
        title="Favorite List"
        items={favorites}
        action={(user) => (
          <Button
            onClick={async () => {
              await api.removeFavorite(currentUserId, user.id);
              loadData();
            }}
            className="bg-yellow-600 hover:bg-yellow-700 text-white px-3 py-1 rounded"
          >
            Remove
          </Button>
        )}
      />

      <Section
        title="My Subscriptions"
        items={subscriptions}
        action={(user) => (
          <Button
            onClick={async () => {
              await api.unsubscribe(currentUserId, user.id);
              loadData();
            }}
            className="bg-slate-700 border border-slate-500 text-white px-3 py-1 rounded"
          >
            Unsubscribe
          </Button>
        )}
      />
    </>
  );
}
