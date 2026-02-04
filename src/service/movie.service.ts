import axios from '@/lib/axios';
import { DynamicRouteParams } from '@/types/global';
import {
  IGenre,
  IMovie,
  IMovieDetails,
  IPaginatedResponse,
} from '@/types/movie';

export const getGenres = async (): Promise<IGenre[]> => {
  try {
    const res = await axios.get('/genre/movie/list');
    return res.data.genres;
  } catch (error) {
    console.error('Error fetching genres:', error);
    return [];
  }
};

export const getTopRatedMovies = async (): Promise<IMovie[]> => {
  try {
    const res = await axios.get('/movie/top_rated');
    return res.data.results;
  } catch (error) {
    console.error('Error fetching top rated movies:', error);
    return [];
  }
};

export const getMoviesByGenre = async ({
  genreId,
  page = 1,
  sortBy = 'popularity.desc',
}: {
  genreId: number | string;
  page?: number;
  sortBy?: string;
}): Promise<IPaginatedResponse<IMovie>> => {
  try {
    const res = await axios.get('/discover/movie', {
      params: {
        with_genres: genreId,
        sort_by: sortBy,
        page: page,
      },
    });

    return res.data;
  } catch (error) {
    console.error(`Error fetching movies for genre ${genreId}:`, error);
    return { results: [], page: 1, total_pages: 1, total_results: 0 };
  }
};

export const getTrendingMovie = async (): Promise<IMovie | null> => {
  try {
    const res = await axios.get('/movie/now_playing', {
      params: { page: 1 },
    });
    return res.data.results?.[0] || null;
  } catch (error) {
    console.error('Error fetching trending movie:', error);
    return null;
  }
};

export const getMovieDetails = async (
  id: string,
): Promise<IMovieDetails | null> => {
  try {
    const res = await axios.get(`/movie/${id}`, {
      params: { append_to_response: 'credits' },
    });
    return res.data;
  } catch (error) {
    console.error(`Error fetching movie details for id ${id}:`, error);
    return null;
  }
};

export const getRelatedMovies = async (
  params: DynamicRouteParams['params'],
): Promise<IMovie[]> => {
  try {
    const { id } = await params;
    const res = await axios.get(`/movie/${id}/recommendations`);
    return res.data.results;
  } catch (error) {
    console.error('Error fetching related movies:', error);
    return [];
  }
};

export const searchMovies = async (query: string): Promise<IMovie[]> => {
  try {
    if (!query.trim()) return [];

    const res = await axios.get('/search/movie', {
      params: {
        query,
        page: 1,
        include_adult: false,
      },
    });

    return res.data.results || [];
  } catch (error) {
    console.error('Error searching movies:', error);
    return [];
  }
};
