"use client";

import GifGrid from "@/components/GifGrid";
import GifModal from "@/components/GifModal";
import SearchBar from "@/components/SearchBar";
import { searchGifs } from "@/lib/giphy";
import { Gif } from "@/types/gif";
import { useState } from "react";

export default function Home() {

  const [data, setData] = useState<Gif[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [offset, setOffset] = useState(0);
  const [error, setError] = useState("");
  const [selectedGif, setSelectedGif] = useState<Gif | null>(null);

  const handleSearch = async (searchValue: string) => {
    setQuery(searchValue);
    setOffset(0);
    setLoading(true);
    setError("");

    try {
      const results = await searchGifs(searchValue, 0);
      setData(results);
    } catch {
      setError("Failed to fetch GIFs");
    } finally {
      setLoading(false);
    }
  }

  const loadMore = async () => {
    const newOffset = offset + 12;
    setOffset(newOffset);
    const more = await searchGifs(query, newOffset);
    setData((prev) => [...prev, ...more]);
  };

  return (
    <main className="max-w-5xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold text-center">GIF Explorer</h1>

      <SearchBar onSearch={handleSearch} />

      {loading && <p className="text-center">Loading...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}
      {!loading && data.length === 0 && query && (
        <p className="text-center">No GIFs found</p>
      )}

      <GifGrid gifsData={data} onSelect={setSelectedGif} />

      {data.length > 0 && (
        <div className="text-center">
          <button
            onClick={loadMore}
            className="mt-4 px-4 py-2 bg-gray-800 text-white rounded-md"
          >
            Load More
          </button>
        </div>
      )}

      {selectedGif && (
        <GifModal gif={selectedGif} onClose={() => setSelectedGif(null)} />
      )}

    </main>
  );
}
