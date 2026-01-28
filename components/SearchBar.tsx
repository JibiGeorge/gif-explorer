"use client";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: Props) {
  return (
    <input
      className="w-full px-4 py-2 border rounded-md"
      placeholder="Search GIFs..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
