import { useEffect, useMemo, useState } from "react";
import { Header } from "./components/Header";
import { SearchBar } from "./components/SearchBar";
import { MovieGrid } from "./components/MovieGrid";
import { MovieDetailDialog } from "./components/MovieDetailDialog";
import { MovieSummary, searchMovies } from "./lib/api";

export function App() {
	const [query, setQuery] = useState("Batman");
	const [page, setPage] = useState(1);
	const [loading, setLoading] = useState(false);
	const [items, setItems] = useState<MovieSummary[]>([]);
	const [total, setTotal] = useState(0);
	const [openId, setOpenId] = useState<string | undefined>(undefined);

	const pageCount = useMemo(() => {
		if (!total) return 0;
		return Math.ceil(total / 10);
	}, [total]);

	useEffect(() => {
		let cancelled = false;
		async function run() {
			setLoading(true);
			try {
				const res = await searchMovies(query, page);
				if (!cancelled) {
					setItems(res.Search || []);
					setTotal(Number(res.totalResults || 0));
				}
			} finally {
				if (!cancelled) setLoading(false);
			}
		}
		run();
		return () => {
			cancelled = true;
		};
	}, [query, page]);

	function onSearch(q: string) {
		if (!q) return;
		setPage(1);
		setQuery(q);
	}

	return (
		<div className="min-h-screen bg-background">
			<Header />
			<main className="mx-auto max-w-6xl px-4 pb-16 pt-6">
				<div className="mb-6">
					<SearchBar onSearch={onSearch} initial={query} />
				</div>
				{loading ? (
					<div className="py-20 text-center text-sm text-gray-400">Loading...</div>
				) : items.length ? (
					<>
						<MovieGrid items={items} onOpen={setOpenId} />
						<div className="mt-6 flex items-center justify-between">
							<div className="text-xs text-gray-400">
								Page {page} of {pageCount || 1} — {total} results
							</div>
							<div className="flex gap-2">
								<button
									disabled={page <= 1}
									onClick={() => setPage((p) => Math.max(1, p - 1))}
									className="rounded-md border border-white/10 px-3 py-2 text-xs text-gray-200 disabled:opacity-40"
								>
									Previous
								</button>
								<button
									disabled={pageCount === 0 || page >= pageCount}
									onClick={() => setPage((p) => p + 1)}
									className="rounded-md border border-white/10 px-3 py-2 text-xs text-gray-200 disabled:opacity-40"
								>
									Next
								</button>
							</div>
						</div>
					</>
				) : (
					<div className="py-20 text-center text-sm text-gray-400">No results</div>
				)}
			</main>
			<MovieDetailDialog open={!!openId} movieId={openId} onOpenChange={(o) => !o && setOpenId(undefined)} />
		</div>
	);
}






