import { Gif } from "@/types/gif";

interface Props {
    gif: Gif;
    onClose: () => void;
}

export default function GifModal({ gif, onClose }: Props) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                onClick={onClose}
            />

            <div className="relative z-10 w-full max-w-2xl mx-4 bg-white rounded-xl shadow-xl overflow-hidden">
                <div className="w-full flex justify-end px-4 py-3 border-b">
                    <button
                        onClick={onClose}
                        aria-label="Close modal"
                        className="text-gray-500 hover:text-black transition text-lg" > ✕
                    </button>
                </div>
                <div className=" flex flex-col gap-3 p-4 justify-center bg-gray-50">
                    <img
                        src={gif.images.original.url}
                        alt={gif.title}
                        className="max-h-[70vh] w-auto rounded-lg"
                    />
                    <h2 className="text-sm font-semibold truncate">
                        {gif.title || "GIF Preview"}
                    </h2>
                </div>
            </div>
        </div>
    );
}
