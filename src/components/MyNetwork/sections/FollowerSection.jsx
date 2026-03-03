import { useEffect, useState } from "react";
import { api } from "../../../lib/mockApi";
import Section from "../../ui/Section";
import { Button } from "../../ui/Button";

export default function FollowersSection({ currentUserId }) {
  const [followers, setFollowers] = useState([]);
  const [following, setFollowing] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    setFollowers(await api.getFollowers(currentUserId));
    setFollowing(await api.getFollowing(currentUserId));
    setLoading(false);
  };

  useEffect(() => {
    async function fetchData() {
      loadData();
    }

    fetchData();
  }, [currentUserId]);

  if (loading) return <p className="text-center text-slate-400">Loading...</p>;

  return (
    <>
      <Section title="Followers" items={followers} />

      <Section
        title="Following"
        items={following}
        action={(user) => (
          <Button
            onClick={async () => {
              await api.unfollowUser(currentUserId, user.id);
              loadData();
            }}
            className="bg-slate-700 border border-slate-500 text-white px-3 py-1 rounded"
          >
            Unfollow
          </Button>
        )}
      />
    </>
  );
}
