"use client";

import GifGrid from "@/components/GifGrid";
import GifModal from "@/components/GifModal";
import SearchBar from "@/components/SearchBar";
import { useDebounce } from "@/hooks/useDebounce";
import { searchGifs } from "@/lib/giphy";
import { Gif } from "@/types/gif";
import { useEffect, useState } from "react";

const PAGE_SIZE = 12;

export default function Home() {

  const [data, setData] = useState<Gif[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [offset, setOffset] = useState(0);
  const [error, setError] = useState("");
  const [selectedGif, setSelectedGif] = useState<Gif | null>(null);
  const [hasMore, setHasMore] = useState(true);

  const debouncedQuery = useDebounce(query, 500);

  const fetchGifs = async (reset = false) => {
    if (!debouncedQuery.trim()) return;

    setLoading(true);
    setError("");

    try {
      const currentOffset = reset ? 0 : offset;
      const results = await searchGifs(
        debouncedQuery,
        currentOffset,
        PAGE_SIZE
      );

      setData((prev) => (reset ? results : [...prev, ...results]));
      setHasMore(results.length === PAGE_SIZE);

      if (reset) {
        setOffset(PAGE_SIZE);
      } else {
        setOffset((prev) => prev + PAGE_SIZE);
      }
    } catch {
      setError("Failed to fetch GIFs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setData([]);
      setOffset(0);
      setHasMore(false);
      return;
    }

    fetchGifs(true);
  }, [debouncedQuery]);

  const loadMore = async () => {
    const newOffset = offset + 12;
    setOffset(newOffset);
    const more = await searchGifs(query, newOffset);
    setData((prev) => [...prev, ...more]);
  };

  return (
    <main className="max-w-5xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold text-center">GIF Explorer</h1>

      <SearchBar value={query} onChange={setQuery} />

      {loading && <p className="text-center">Loading...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}
      {!loading && data.length === 0 && query && (
        <p className="text-center">No GIFs found</p>
      )}

      <GifGrid gifsData={data} onSelect={setSelectedGif} />

      {hasMore && data.length > 0 && (
        <div className="text-center">
          <button
            disabled={loading}
            onClick={() => fetchGifs()}
            className="mt-4 px-4 py-2 bg-black text-white rounded-md disabled:opacity-50"
          >
            {loading ? "Loading..." : "Load More"}
          </button>
        </div>
      )}

      {selectedGif && (
        <GifModal gif={selectedGif} onClose={() => setSelectedGif(null)} />
      )}

    </main>
  );
}
