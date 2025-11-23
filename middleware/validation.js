// Mengecek request sebelum masuk ke controller
export const validateSiswa = (req, res, next) => { // dijalankan sblm request masuk ke contoller
  const { kode_siswa, nama_siswa, alamat, tanggal_lahir, jurusan} = req.body;

  if (!kode_siswa || !nama_siswa || !alamat || !tanggal_lahir || !jurusan ) {
    return res.status(400).json({ message: "Semua fields wajib diisi!" });
  }

  next();
};