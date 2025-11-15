import { Router } from "express";
import axios from "axios";
import { config } from "../config.js";

export const moviesRouter = Router();

moviesRouter.get("/search", async (req, res) => {
  try {
    const q = String(req.query.q || "").trim();
    const page = Number(req.query.page || 1);
    if (!q) {
      return res.status(400).json({ error: "Missing query parameter 'q'" });
    }
    const url = `${config.omdb.url}?apikey=${encodeURIComponent(config.omdb.key)}&s=${encodeURIComponent(q)}&page=${page}`;
    const response = await axios.get(url);
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch search results" });
  }
});

moviesRouter.get("/movie/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const url = `${config.omdb.url}?apikey=${encodeURIComponent(config.omdb.key)}&i=${encodeURIComponent(id)}&plot=full`;
    const response = await axios.get(url);
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch movie" });
  }
});






