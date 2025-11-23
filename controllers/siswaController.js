// Tempat logika crud
import db from "../config/db.js";

//  Ambil semua data
export const getAllSiswa = (req, res) => {
  const q = "SELECT * FROM siswa";
  db.query(q, (err, data) => {
    if (err) return res.status(500).json({ message: err.message });
    res.status(200).json(data);
  });
};

//  Ambil berdasarkan kode_siswa
export const getSiswaByKode = (req, res) => {
  const q = "SELECT * FROM siswa WHERE kode_siswa = ?";
  db.query(q, [req.params.kode_siswa], (err, data) => {
    if (err) return res.status(500).json({ message: err.message });
    if (data.length === 0) 
      return res.status(404).json({ message: "Data tidak ditemukan" });
    res.status(200).json(data[0]);
  });
};

//  Tambah siswa
export const createSiswa = (req, res) => {
  const { kode_siswa, nama_siswa, alamat, tanggal_lahir, jurusan } = req.body;
  const q =
    "INSERT INTO siswa (kode_siswa, nama_siswa, alamat, tanggal_lahir, jurusan)  VALUES (?, ?, ?, ?, ?)";
  db.query(q, [kode_siswa, nama_siswa, alamat, tanggal_lahir, jurusan] , (err) => {
    if (err) {
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(400).json({ message: "Kode siswa sudah terdaftar" });
      }
      return res.status(500).json({ message: err.message });
    }
    res.status(201).json({ message: "Data siswa berhasil ditambahkan" });
  });
};


//  Update data siswa
export const updateSiswa = (req, res) => {
  const { nama_siswa, alamat, tanggal_lahir, jurusan } = req.body;
  const kode_siswa_to_update = req.params.kode_siswa
  const q =
    "UPDATE siswa SET nama_siswa=?, alamat=?, tanggal_lahir=?, jurusan=?  WHERE kode_siswa=?";
  db.query(q, [nama_siswa, alamat, tanggal_lahir, jurusan,  kode_siswa_to_update], (err, result) => {
    if (err) return res.status(500).json({ message: err.message });
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Data tidak ditemukan" });
    res.status(200).json({ message: "Data siswa berhasil diubah" });
  });
};


// 🔹 Hapus data siswa
export const deleteSiswa = (req, res) => {
  const q = "DELETE FROM siswa WHERE kode_siswa=?";
  db.query(q, [req.params.kode_siswa], (err, result) => {
    if (err) return res.status(500).json({ message: err.message });
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Data tidak ditemukan" });
    res.status(200).json({ message: "Data siswa berhasil dihapus" });
  });
};