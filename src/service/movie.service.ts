import axios from '@/lib/axios';
import { IGenre, IMovie, IMovieDetails } from '@/types/movie';

export const getGenres = async (): Promise<IGenre[]> => {
  const res = await axios.get('/genre/movie/list');
  return res.data.genres;
};

export const getTopRatedMovies = async (): Promise<IMovie[]> => {
  const res = await axios.get('/movie/top_rated');
  return res.data.results;
};

export const getTrendingMovie = async (): Promise<IMovie> => {
  const res = await axios.get('/movie/now_playing', {
    params: { page: 1 },
  });
  return res.data.results?.[0];
};

export const getMovieDetails = async (id: string): Promise<IMovieDetails> => {
  const res = await axios.get(`/movie/${id}`, {
    params: { append_to_response: 'credits' },
  });
  return res.data;
};

export const getRelatedMovies = async (id: string): Promise<IMovie[]> => {
  const res = await axios.get(`/movie/${id}/recommendations`);
  return res.data.results;
};
