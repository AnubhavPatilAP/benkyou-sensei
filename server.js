import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";
import decksRouter from "./routes/decks.js";
import adminRouter from "./routes/admin.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// serve uploaded files
app.use('/uploads', express.static(path.resolve('uploads')));

// connect mongodb
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser:true, useUnifiedTopology:true })
  .then(()=>console.log("MongoDB connected"))
  .catch(e=>console.error("Mongo error", e));

// routes
app.use("/api/decks", decksRouter);
app.use("/api/admin", adminRouter);

app.get("/api/ping", (req,res) => res.json({ ok:true }));

const port = process.env.PORT || 4000;
app.listen(port, () => console.log("Server listening on", port));
