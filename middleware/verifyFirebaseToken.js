import admin from "firebase-admin";

export default async function verifyFirebaseToken(req, res, next){
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) return res.status(401).json({ error: "No token" });
  const idToken = authHeader.split(" ")[1];
  try {
    const decoded = await admin.auth().verifyIdToken(idToken);
    req.user = decoded; // contains uid, claims
    next();
  } catch (e) {
    console.error("Token verify fail", e);
    res.status(401).json({ error: "Invalid token" });
  }
}
