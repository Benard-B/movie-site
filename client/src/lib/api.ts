import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000";

export type MovieSummary = {
	Title: string;
	Year: string;
	imdbID: string;
	Type: string;
	Poster: string;
};

export type MovieDetail = {
	Title: string;
	Year: string;
	Rated?: string;
	Released?: string;
	Runtime?: string;
	Genre?: string;
	Director?: string;
	Writer?: string;
	Actors?: string;
	Plot?: string;
	Language?: string;
	Country?: string;
	Awards?: string;
	Poster: string;
	Ratings?: { Source: string; Value: string }[];
	Metascore?: string;
	imdbRating?: string;
	imdbVotes?: string;
	imdbID: string;
	Type: string;
	DVD?: string;
	BoxOffice?: string;
	Production?: string;
	Website?: string;
	Response: string;
};

export async function searchMovies(q: string, page = 1) {
	const res = await axios.get(`${API_BASE}/api/search`, {
		params: { q, page }
	});
	return res.data as { Response: string; Search?: MovieSummary[]; totalResults?: string; Error?: string };
}

export async function getMovie(id: string) {
	const res = await axios.get(`${API_BASE}/api/movie/${id}`);
	return res.data as MovieDetail;
}

export async function listFavorites() {
	const res = await axios.get(`${API_BASE}/api/favorites`);
	return res.data as Array<{ _id: string; imdbID: string; title: string; poster?: string; year?: string }>;
}

export async function addFavorite(payload: { imdbID: string; title: string; poster?: string; year?: string }) {
	const res = await axios.post(`${API_BASE}/api/favorites`, payload);
	return res.data;
}

export async function removeFavorite(id: string) {
	const res = await axios.delete(`${API_BASE}/api/favorites/${id}`);
	return res.data;
}






