import { Gif } from "@/types/gif";

interface Props {
  gif: Gif;
  onClick: () => void;
}

export default function GifCard({ gif, onClick }: Props) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => e.key === "Enter" && onClick()}
      className="group cursor-pointer rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-black"
    >
      <div className="relative aspect-[4/3] bg-gray-100">
        <img
          src={gif.images.fixed_width.url}
          alt={gif.title || "GIF"}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-end ">
          <p className="text-white text-xs p-2 line-clamp-2">
            {gif.title || "Untitled GIF"}
          </p>
        </div>
      </div>
      <div className="p-2">
        <p className="text-sm font-medium truncate text-gray-800">
          {gif.title || "Untitled GIF"}
        </p>
      </div>
    </div>
  );
}
