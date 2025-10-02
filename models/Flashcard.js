import mongoose from "mongoose";

const FlashcardSchema = new mongoose.Schema({
  deckId: { type: mongoose.Schema.Types.ObjectId, ref: 'Deck', required: true },
  front: String,
  reading: String,
  back: String,
  example: String,
  imageUrl: String,
  audioUrl: String,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Flashcard', FlashcardSchema);
