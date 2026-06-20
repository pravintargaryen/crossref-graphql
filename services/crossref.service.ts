import axios from "axios";

const BASE_URL = "https://api.crossref.org";

export async function searchWorks(
    query: string,
    rows: number = 20,
    cursor: string
) {
    const response = await axios.get(
        `${BASE_URL}/works`,
        {
            params: {
                query,
                rows,
                cursor
            }
        }
    );

    return response.data.message;
}

export async function getWork(
    doi: string
) {
    const response = await axios.get(
        `https://api.crossref.org/works/${encodeURIComponent(doi)}`
    );

    return response.data.message;
}