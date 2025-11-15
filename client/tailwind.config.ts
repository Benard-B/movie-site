import type { Config } from "tailwindcss";

export default {
	content: ["./index.html", "./src/**/*.{ts,tsx}"],
	theme: {
		extend: {
			colors: {
				background: "#0b0f17",
				card: "#121826",
				accent: "#22d3ee"
			},
			boxShadow: {
				card: "0 10px 30px -10px rgba(0,0,0,0.5)"
			}
		}
	},
	plugins: []
} satisfies Config;






