const mongoose = require("mongoose");

const featuredCardSchema = new mongoose.Schema(
  {
    card: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "PokemonCard",
      required: true,
    },
    descrizione: {
      type: String,
      default: "",
    },
    label: {
      type: String,
      default: "Featured this week",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("FeaturedCard", featuredCardSchema);
