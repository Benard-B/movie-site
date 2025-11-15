import * as Dialog from "@radix-ui/react-dialog";
import { useEffect, useState } from "react";
import { MovieDetail, getMovie } from "../lib/api";

export function MovieDetailDialog(props: { open: boolean; onOpenChange: (o: boolean) => void; movieId?: string }) {
	const { open, onOpenChange, movieId } = props;
	const [loading, setLoading] = useState(false);
	const [data, setData] = useState<MovieDetail | null>(null);

	useEffect(() => {
		let cancelled = false;
		async function load() {
			if (!movieId) return;
			setLoading(true);
			try {
				const res = await getMovie(movieId);
				if (!cancelled) setData(res);
			} finally {
				if (!cancelled) setLoading(false);
			}
		}
		if (open) load();
		return () => {
			cancelled = true;
		};
	}, [open, movieId]);

	return (
		<Dialog.Root open={open} onOpenChange={onOpenChange}>
			<Dialog.Portal>
				<Dialog.Overlay className="fixed inset-0 bg-black/70 data-[state=open]:animate-in data-[state=closed]:animate-out" />
				<Dialog.Content className="fixed left-1/2 top-1/2 w-[95vw] max-w-3xl -translate-x-1/2 -translate-y-1/2 rounded-xl border border-white/10 bg-card p-4 shadow-card focus:outline-none">
					{loading && <div className="p-6 text-center text-sm text-gray-400">Loading...</div>}
					{!loading && data && (
						<div className="grid gap-4 md:grid-cols-[240px,1fr]">
							<img
								src={data.Poster !== "N/A" ? data.Poster : "https://placehold.co/400x600?text=No+Poster"}
								alt={data.Title}
								className="mx-auto aspect-[2/3] w-48 rounded-lg object-cover md:mx-0 md:w-60"
							/>
							<div className="space-y-2">
								<Dialog.Title className="text-lg font-semibold">{data.Title}</Dialog.Title>
								<div className="text-xs text-gray-400">{[data.Year, data.Runtime, data.Genre].filter(Boolean).join(" • ")}</div>
								<p className="text-sm text-gray-200">{data.Plot}</p>
								<div className="grid grid-cols-2 gap-2 text-xs text-gray-300 sm:grid-cols-3">
									<div><span className="text-gray-500">Director:</span> {data.Director || "-"}</div>
									<div><span className="text-gray-500">Actors:</span> {data.Actors || "-"}</div>
									<div><span className="text-gray-500">Rating:</span> {data.imdbRating || "-"}</div>
								</div>
							</div>
						</div>
					)}
					<Dialog.Close asChild>
						<button
							className="absolute right-3 top-3 rounded-md border border-white/10 px-2 py-1 text-xs text-gray-300 hover:bg-white/5"
							aria-label="Close"
						>
							Close
						</button>
					</Dialog.Close>
				</Dialog.Content>
			</Dialog.Portal>
		</Dialog.Root>
	);
}






