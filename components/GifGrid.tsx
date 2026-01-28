
import { Gif, gifsData } from "@/types/gif";
import GifCard from "./GifCard";

interface Props {
    gifsData: Gif[];
    onSelect: (gif: Gif) => void;
}

export default function GifGrid({ gifsData, onSelect }: Props) {
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {gifsData.map((gif: Gif) => (
                <GifCard
                    key={gif.id}
                    gif={gif}
                    onClick={() => onSelect(gif)}
                />
            ))}
        </div>
    );
}
