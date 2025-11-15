import { useEffect, useState } from "react";
import { listFavorites } from "../lib/api";

export function Header() {
	const [count, setCount] = useState<number>(0);
	useEffect(() => {
		listFavorites().then(f => setCount(f.length)).catch(() => setCount(0));
	}, []);
	return (
		<header className="sticky top-0 z-10 w-full border-b border-white/10 bg-background/80 backdrop-blur">
			<div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
				<h1 className="text-xl font-semibold tracking-tight">
					<span className="text-accent">Movie</span>Site
				</h1>
				<div className="text-sm text-gray-400">
					Favorites: <span className="text-gray-200">{count}</span>
				</div>
			</div>
		</header>
	);
}






