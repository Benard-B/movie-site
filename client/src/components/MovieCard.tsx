import { MovieSummary, addFavorite } from "../lib/api";

export function MovieCard({ movie, onOpen }: { movie: MovieSummary; onOpen: (id: string) => void }) {
	return (
		<div className="group relative flex h-full flex-col overflow-hidden rounded-xl bg-card shadow-card ring-1 ring-white/5">
			<div className="relative aspect-[2/3] w-full overflow-hidden">
				<img
					src={movie.Poster !== "N/A" ? movie.Poster : "https://placehold.co/400x600?text=No+Poster"}
					alt={movie.Title}
					className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
					loading="lazy"
				/>
				<div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
			</div>
			<div className="flex flex-1 flex-col p-3">
				<div className="mb-1 line-clamp-2 text-sm font-medium">{movie.Title}</div>
				<div className="mb-3 text-xs text-gray-400">{movie.Year}</div>
				<div className="mt-auto flex gap-2">
					<button
						onClick={() => onOpen(movie.imdbID)}
						className="flex-1 rounded-lg border border-white/10 px-3 py-2 text-xs text-gray-200 transition hover:bg-white/5"
					>
						Details
					</button>
					<button
						onClick={() => addFavorite({ imdbID: movie.imdbID, title: movie.Title, poster: movie.Poster, year: movie.Year })}
						className="rounded-lg bg-accent px-3 py-2 text-xs font-semibold text-black transition hover:brightness-110"
						title="Add to favorites"
					>
						Save
					</button>
				</div>
			</div>
		</div>
	);
}






