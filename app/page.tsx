"use client";

import GifGrid from "@/components/GifGrid";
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

  return (
    <main className="max-w-5xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold text-center">GIF Explorer</h1>

      <SearchBar onSearch={handleSearch} />

      {loading && <p className="text-center">Loading...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}
      {!loading && data.length === 0 && query && (
        <p className="text-center">No GIFs found</p>
      )}

      <GifGrid gifsData={data} />

    </main>
  );
}
