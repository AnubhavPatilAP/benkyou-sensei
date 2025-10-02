// NOTE: apkg import is non-trivial. This file is a conceptual placeholder.
// You can implement a real importer with a library that extracts the apkg SQLite DB
// and maps notes to cards. If you want, I can provide a tested python script
// to extract apkg -> json, or implement using node modules that can read sqlite.

export async function importApkg(filePath, createdBy) {
  // parse apkg -> extract decks and notes
  // create Deck and Flashcard documents
  // return created decks
  throw new Error("Anki import not implemented. Use a helper script.");
}
