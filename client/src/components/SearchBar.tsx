import { FormEvent, useState } from "react";

export function SearchBar(props: { onSearch: (q: string) => void; initial?: string }) {
	const [q, setQ] = useState(props.initial || "");
	function onSubmit(e: FormEvent) {
		e.preventDefault();
		props.onSearch(q.trim());
	}
	return (
		<form onSubmit={onSubmit} className="flex w-full items-center gap-2">
			<input
				value={q}
				onChange={(e) => setQ(e.target.value)}
				placeholder="Search movies by title..."
				className="h-11 w-full rounded-lg border border-white/10 bg-card px-4 text-sm outline-none ring-accent/30 transition focus:ring-2"
			/>
			<button
				type="submit"
				className="h-11 rounded-lg bg-accent px-4 text-sm font-medium text-black transition hover:brightness-110"
			>
				Search
			</button>
		</form>
	);
}






