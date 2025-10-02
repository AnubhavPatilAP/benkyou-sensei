import express from "express";
import admin from "firebase-admin";
import dotenv from "dotenv";
dotenv.config();
const router = express.Router();

// Route to set a user as admin via uid (PROTECTED: run server-side manually or protect)
router.post("/set-admin", async (req,res) => {
  const { uid } = req.body;
  if (!uid) return res.status(400).json({ error: "uid required" });
  try {
    await admin.auth().setCustomUserClaims(uid, { admin: true });
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

export default router;
