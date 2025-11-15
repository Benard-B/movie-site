import { MovieSummary } from "../lib/api";
import { MovieCard } from "./MovieCard";

export function MovieGrid({ items, onOpen }: { items: MovieSummary[]; onOpen: (id: string) => void }) {
	return (
		<div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
			{items.map((m) => (
				<MovieCard key={m.imdbID} movie={m} onOpen={onOpen} />
			))}
		</div>
	);
}






