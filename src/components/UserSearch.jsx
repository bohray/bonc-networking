import { useState } from "react";
import { api } from "../lib/mockApi";
import ResultCard from "./ui/ResultCard";
import { Button } from "./ui/Button";
import { cn } from "../lib/utils";

export function UserSearch({ currentUserId }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    const trimmedQuery = query.trim();

    if (!trimmedQuery) {
      setResults([]);
      setHasSearched(false);
      return;
    }

    try {
      setLoading(true);
      const data = await api.searchUsers(trimmedQuery);
      setResults(data);
      setHasSearched(true);
    } catch (error) {
      console.error("Search failed:", error);
      setResults([]);
      setHasSearched(true);
    } finally {
      setLoading(false);
      setHasSearched(false);
    }
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSearch();
        }}
        className="flex flex-col lg:flex-row gap-3"
      >
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Search by name, title, or bio..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-slate-700 border border-slate-600 text-white placeholder:text-slate-400 px-3 py-2 pr-10 rounded-md"
          />

          <Button
            type="button"
            onClick={() => {
              setQuery("");
              setResults([]);
            }}
            disabled={!query.trim()}
            className={cn(
              "absolute right-2 top-1/2 -translate-y-1/2 px-1 text-slate-400",
              !query.trim()
                ? "cursor-not-allowed opacity-50"
                : "text-white cursor-pointer hover:underline",
            )}
          >
            x
          </Button>
        </div>

        <Button
          type="submit"
          className="bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-8 py-2 rounded-md cursor-pointer active:scale-95 transition-all duration-300 ease-in-out"
        >
          Search
        </Button>
      </form>

      {loading ? (
        <div className="flex justify-center items-center py-12">
          <div className="w-12 h-12 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
        </div>
      ) : results.length > 0 ? (
        <div className="space-y-4">
          {results.map((user) => (
            <ResultCard
              key={user.id}
              user={user}
              currentUserId={currentUserId}
            />
          ))}
        </div>
      ) : hasSearched ? (
        <p className="text-center text-slate-400 py-12 text-lg">
          No users found matching your search
        </p>
      ) : (
        <p className="text-center text-slate-400 py-12 text-lg">
          Start Searching for users
        </p>
      )}
    </div>
  );
}
