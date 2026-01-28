"use client";

import { useState } from "react";

interface Props {
    onSearch: (query: string) => void;
}

export default function SearchBar({ onSearch }: Props) {
    const [value, setValue] = useState("");

    const handleSubmit = () => {
        if (value.trim()) {
            onSearch(value);
        }
    };

    return (
        <div className="flex gap-2">
            <input
                className="flex-1 px-4 py-2 border rounded-md"
                placeholder="Search GIFs..."
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            />
            <button
                onClick={handleSubmit}
                className="px-4 py-2 bg-black text-white rounded-md"
            >
                Search
            </button>
        </div>
    );
}
