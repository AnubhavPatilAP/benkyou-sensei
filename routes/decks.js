import express from "express";
import Deck from "../models/Deck.js";
import Flashcard from "../models/Flashcard.js";
import multer from "multer";
import path from "path";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

// Get all decks
router.get("/", async (req,res) => {
  const decks = await Deck.find().lean();
  res.json(decks);
});

// Get cards for a deck
router.get("/:id/cards", async (req,res) => {
  try {
    const cards = await Flashcard.find({ deckId: req.params.id }).lean();
    // include deck title in first card for simple UI convenience
    const deck = await Deck.findById(req.params.id).lean();
    const augmented = cards.map(c => ({ ...c, deckTitle: deck?.title || '' }));
    res.json(augmented);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// Create deck (admin-only in production)
router.post("/", async (req,res) => {
  try {
    const deck = await Deck.create(req.body);
    res.json(deck);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// Add card with optional image/audio upload
router.post("/card", upload.fields([{ name: "image" }, { name: "audio" }]), async (req,res) => {
  try {
    const { deckId, front, reading, back, example } = req.body;
    const imageFile = req.files?.image?.[0];
    const audioFile = req.files?.audio?.[0];

    const base = req.protocol + '://' + req.get('host');
    const imageUrl = imageFile ? `${base}/uploads/${imageFile.filename}` : undefined;
    const audioUrl = audioFile ? `${base}/uploads/${audioFile.filename}` : undefined;

    const card = await Flashcard.create({ deckId, front, reading, back, example, imageUrl, audioUrl });
    await Deck.findByIdAndUpdate(deckId, { $inc: { cardCount: 1 }});
    res.json(card);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

export default router;
