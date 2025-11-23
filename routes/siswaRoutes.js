// Tempat membuat endpoint
import express from "express"; //membuat router baru 
import {
  getAllSiswa,
  getSiswaByKode,
  createSiswa,
  updateSiswa,
  deleteSiswa,
} from "../controllers/siswaController.js";
import { validateSiswa } from "../middleware/validation.js";

const router = express.Router(); // membuat objek router baru utk menampung semua route

router.get("/", getAllSiswa);
router.get("/:kode_siswa", getSiswaByKode);
router.post("/", validateSiswa, createSiswa);
router.put("/:kode_siswa", validateSiswa, updateSiswa);
router.delete("/:kode_siswa", deleteSiswa);

export default router;