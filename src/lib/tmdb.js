const API_URL =
  "https://api.themoviedb.org/3";

export const IMAGE_URL =
  "https://image.tmdb.org/t/p/w500";

export const BACKDROP_URL =
  "https://image.tmdb.org/t/p/original";

export async function tmdbFetch(
  endpoint,
  params = {}
) {
  const token =
    import.meta.env.VITE_TMDB_TOKEN;

  const searchParams =
    new URLSearchParams();

  Object.entries(params).forEach(
    ([key, value]) => {
      if (
        value !== undefined &&
        value !== null &&
        value !== ""
      ) {
        searchParams.set(
          key,
          value
        );
      }
    }
  );

  const queryString =
    searchParams.toString();

  const url =
    `${API_URL}${endpoint}${
      queryString
        ? `?${queryString}`
        : ""
    }`;

  const response =
    await fetch(
      url,
      {
        headers: {
          Authorization:
            `Bearer ${token}`,
          accept:
            "application/json",
        },
      }
    );

  if (!response.ok) {
    throw new Error(
      `TMDB Error ${response.status}`
    );
  }

  return response.json();
}