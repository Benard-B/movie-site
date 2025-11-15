import { Router } from "express";
import { FavoriteModel } from "../models/Favorite.js";

export const favoritesRouter = Router();

favoritesRouter.get("/", async (_req, res) => {
  const favorites = await FavoriteModel.find().sort({ createdAt: -1 }).lean();
  res.json(favorites);
});

favoritesRouter.post("/", async (req, res) => {
  const { imdbID, title, poster, year } = req.body || {};
  if (!imdbID || !title) {
    return res.status(400).json({ error: "imdbID and title are required" });
  }
  try {
    const created = await FavoriteModel.findOneAndUpdate(
      { imdbID },
      { imdbID, title, poster, year },
      { new: true, upsert: true }
    );
    res.status(201).json(created);
  } catch (e) {
    res.status(500).json({ error: "Failed to save favorite" });
  }
});

favoritesRouter.delete("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const result = await FavoriteModel.findByIdAndDelete(id);
    if (!result) {
      return res.status(404).json({ error: "Favorite not found" });
    }
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: "Failed to delete favorite" });
  }
});






