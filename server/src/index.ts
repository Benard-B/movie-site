import express from "express";
import cors from "cors";
import { config, assertRequiredConfig } from "./config.js";
import { connectToDatabase } from "./db.js";
import { moviesRouter } from "./routes/movies.js";
import { favoritesRouter } from "./routes/favorites.js";

async function start() {
  try {
    assertRequiredConfig();
    await connectToDatabase();

    const app = express();
    app.use(cors());
    app.use(express.json());

    app.get("/api/health", (_req, res) => res.json({ ok: true }));
    app.use("/api", moviesRouter);
    app.use("/api/favorites", favoritesRouter);

    app.listen(config.port, () => {
      console.log(`Server running on http://localhost:${config.port}`);
    });
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

start();






