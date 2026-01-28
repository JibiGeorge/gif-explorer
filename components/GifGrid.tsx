
import { Gif, gifsData } from "@/types/gif";
import GifCard from "./GifCard";

export default function GifGrid() {
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {gifsData.map((gif: Gif) => (
                <GifCard
                    key={gif.id}
                    gif={gif}
                />
            ))}
        </div>
    );
}
