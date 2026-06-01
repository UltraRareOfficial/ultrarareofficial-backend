const mongoose = require("mongoose");

const pokemonCardSchema = new mongoose.Schema(
  {
    nome: {
      type: String,
      required: true,
    },
    foto: {
      type: String,
      required: true,
    },
    condizioni: {
      type: String,
      required: true,
    },
    set: {
      type: String,
    },
    olografica: {
      type: Boolean,
      default: false,
    },
    lingua: {
      type: String,
      required: true,
    },
    quantita: {
      type: Number,
      default: 1,
    },
    disponibilita: {
      type: Boolean,
      required: true,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("PokemonCard", pokemonCardSchema);
