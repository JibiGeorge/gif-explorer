import { Gif } from "@/types/gif";

interface Props {
    gif: Gif;
}

export default function GifCard({ gif }: Props) {
    return (
        <div className="cursor-pointer hover:scale-105 transition">
            <img
                src={gif.images.fixed_width.url}
                alt={gif.title}
                className="rounded-md w-full"
            />
            <p className="text-sm mt-1 truncate">{gif.title || "Untitled"}</p>
        </div>
    );
}
