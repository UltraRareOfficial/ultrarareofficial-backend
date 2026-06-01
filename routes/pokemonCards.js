const express = require("express");
const router = express.Router();
const PokemonCard = require("../models/PokemonCard");
const { upload } = require("../middleware/cloudinaryUpload");

// GET - tutte le carte
router.get("/", async (req, res) => {
  try {
    const cards = await PokemonCard.find();
    res.json(cards);
  } catch (err) {
    console.error("GET /pokemonCards error:", err);
    res.status(500).json({ message: err.message });
  }
});

// GET - singola carta per id
router.get("/:id", async (req, res) => {
  try {
    const card = await PokemonCard.findById(req.params.id);
    if (!card) {
      return res.status(404).json({ message: "Carta non trovata" });
    }
    res.json(card);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST - crea una carta (con upload foto)
router.post("/", upload.single("foto"), async (req, res) => {
  try {
    const cardData = {
      ...req.body,
      foto: req.file.path,
    };

    if (req.body.olografica !== undefined) {
      cardData.olografica = req.body.olografica === "true";
    }
    if (req.body.quantita !== undefined) {
      cardData.quantita = Number(req.body.quantita);
    }
    if (req.body.disponibilita !== undefined) {
      cardData.disponibilita = req.body.disponibilita === "true";
    }

    const card = new PokemonCard(cardData);
    const savedCard = await card.save();
    res.status(201).json(savedCard);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT - modifica una carta (con upload foto opzionale)
router.put("/:id", upload.single("foto"), async (req, res) => {
  try {
    const updateData = { ...req.body };

    if (req.file) {
      updateData.foto = req.file.path;
    }
    if (req.body.olografica !== undefined) {
      updateData.olografica = req.body.olografica === "true";
    }
    if (req.body.quantita !== undefined) {
      updateData.quantita = Number(req.body.quantita);
    }
    if (req.body.disponibilita !== undefined) {
      updateData.disponibilita = req.body.disponibilita === "true";
    }

    const card = await PokemonCard.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );
    if (!card) {
      return res.status(404).json({ message: "Carta non trovata" });
    }
    res.json(card);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE - elimina una carta
router.delete("/:id", async (req, res) => {
  try {
    const card = await PokemonCard.findByIdAndDelete(req.params.id);
    if (!card) {
      return res.status(404).json({ message: "Carta non trovata" });
    }
    res.json({ message: "Carta eliminata" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
