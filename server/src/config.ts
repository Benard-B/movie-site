import dotenv from "dotenv";
dotenv.config();

export const config = {
  port: process.env.PORT ? Number(process.env.PORT) : 4000,
  mongoUri: process.env.MONGODB_URI || "",
  omdb: {
    url: process.env.OMDB_API_URL || "https://www.omdbapi.com/",
    key: process.env.OMDB_API_KEY || ""
  }
};

export function assertRequiredConfig() {
  if (!config.omdb.key) {
    throw new Error("OMDB_API_KEY is required. Set it in server/.env");
  }
  if (!config.mongoUri) {
    throw new Error("MONGODB_URI is required. Set it in server/.env");
  }
}






