import axios from "axios";
import { Gif } from "@/types/gif";

const API_KEY = process.env.NEXT_PUBLIC_GIPHY_API_KEY;
const BASE_URL = "https://api.giphy.com/v1/gifs/search";

export async function searchGifs(
  query: string,
  offset = 0,
  limit = 12
): Promise<Gif[]> {
  const response = await axios.get(BASE_URL, {
    params: {
      api_key: API_KEY,
      q: query,
      limit,
      offset,
    },
  });

  return response.data.data;
}
