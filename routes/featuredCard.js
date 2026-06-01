const express = require("express");
const router = express.Router();
const FeaturedCard = require("../models/FeaturedCard");

// GET - ottieni la carta in evidenza (populated con i dati della carta)
router.get("/", async (req, res) => {
  try {
    const featured = await FeaturedCard.findOne()
      .sort({ updatedAt: -1 })
      .populate("card");

    if (!featured || !featured.card) {
      return res.status(404).json({ message: "Nessuna carta in evidenza" });
    }
    res.json(featured);
  } catch (err) {
    console.error("GET /featuredCard error:", err);
    res.status(500).json({ message: err.message });
  }
});

// PUT - imposta o aggiorna la carta in evidenza
router.put("/", async (req, res) => {
  try {
    const { cardId, descrizione, label } = req.body;

    if (!cardId) {
      return res.status(400).json({ message: "cardId è obbligatorio" });
    }

    // Upsert: se esiste aggiorna, altrimenti crea
    let featured = await FeaturedCard.findOne();

    if (featured) {
      featured.card = cardId;
      if (descrizione !== undefined) featured.descrizione = descrizione;
      if (label !== undefined) featured.label = label;
      await featured.save();
    } else {
      featured = new FeaturedCard({
        card: cardId,
        descrizione: descrizione || "",
        label: label || "Featured this week",
      });
      await featured.save();
    }

    featured = await FeaturedCard.findById(featured._id).populate("card");
    res.json(featured);
  } catch (err) {
    console.error("PUT /featuredCard error:", err);
    res.status(400).json({ message: err.message });
  }
});

// DELETE - rimuovi la carta in evidenza
router.delete("/", async (req, res) => {
  try {
    await FeaturedCard.deleteMany();
    res.json({ message: "Carta in evidenza rimossa" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
