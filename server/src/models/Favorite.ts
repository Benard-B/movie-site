import mongoose from "mongoose";

const favoriteSchema = new mongoose.Schema(
  {
    imdbID: { type: String, required: true, index: true, unique: true },
    title: { type: String, required: true },
    poster: { type: String },
    year: { type: String }
  },
  { timestamps: true }
);

export type FavoriteDocument = mongoose.InferSchemaType<typeof favoriteSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const FavoriteModel =
  mongoose.models.Favorite || mongoose.model("Favorite", favoriteSchema);






