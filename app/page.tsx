"use client";

import GifGrid from "@/components/GifGrid";
import SearchBar from "@/components/SearchBar";

export default function Home() {

  const handleSearch = () => { }
  return (
    <main className="max-w-5xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold text-center">GIF Explorer</h1>

      <SearchBar onSearch={handleSearch} />

      <GifGrid />

    </main>
  );
}
