// file utama be
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import siswaRoutes from "./routes/siswaRoutes.js"; // mendefinisikan endpoint
import db from "./config/db.js";

dotenv.config();
const app = express(); //semua pengaturan lewat sini

app.use(cors());
app.use(express.json());

app.use("/api/siswa_ujk", siswaRoutes); // menggabungkan semua route

app.listen(process.env.PORT, () => {
  console.log(` Server berjalan di port ${process.env.PORT}`);
});


