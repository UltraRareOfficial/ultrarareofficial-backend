const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const pokemonCardsRoute = require("./routes/pokemonCards");
const featuredCardRoute = require("./routes/featuredCard");

const server = express();

server.use(cors());
server.use(express.json());

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("Connesso a MongoDB"))
  .catch((err) => console.error("Errore connessione MongoDB:", err));

server.use("/pokemonCards", pokemonCardsRoute);
server.use("/featuredCard", featuredCardRoute);
server.use("/admin", express.static(path.join(__dirname, "..", "admin")));
server.use("/", express.static(path.join(__dirname, "..", "frontend")));

// Error handler globale — cattura errori di multer/cloudinary
server.use((err, req, res, next) => {
  console.error("ERRORE SERVER:", err);
  res.status(500).json({ message: err.message || "Errore interno del server" });
});

const PORT = process.env.PORT || 3001;

server.listen(PORT, () => {
  console.log(`Server in ascolto sulla porta ${PORT}`);
});
