import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function EditSiswa() {
  const { id } = useParams(); // Mengambil ID dari URL
  const navigate = useNavigate();
  const [nama_siswa, setNama] = useState("");
  const [alamat_siswa, setAlamat] = useState("");
  const [tgl_siswa, setTgl] = useState("");
  const [jurusan_siswa, setJurusan] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategory();
  }, [id]);

  const fetchCategory = async () => {
    try {
      const resp = await axios.get(`http://localhost:3000/api/siswa/${id}`);
      const data = resp.data;
      setNama(data.nama_siswa);
      setAlamat(data.alamat_siswa);
      setTgl(data.tgl_siswa);
      setJurusan(data.jurusan_siswa);
    } catch (err) {
      alert(
        "Gagal mengambil data siswa: " +
          (err.response?.data?.message || err.message)
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:3000/api/siswa/${id}`, { nama_siswa, alamat_siswa, tgl_siswa, jurusan_siswa });
      alert("siswa berhasil diperbarui!");
      navigate("/"); // Kembali ke halaman daftar film
    } catch (err) {
      console.log(err.response?.data?.message);

      alert(
        "Gagal memperbarui siswa: " +
          (err.response?.data?.message || err.message)
      );
    }
  };

  if (loading) {
    return (
      <div className="text-center my-2 ms-1 d-inline">
        <div className="spinner-border text-danger" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="card-header mb-4">
        <h1>👨‍🎓 Edit Siswa</h1>
      </div>
      <div className="fade-in card-body d-flex justify-content-center align-items-center bg-white p-3 border rounded w-50 mx-auto">
        <div className="w-100">
          <form onSubmit={handleSubmit}>
            <div className="form-group mb-3">
              <label>Nama</label>
              <input
                type="text"
                value={nama_siswa}
                onChange={(e) => setNama(e.target.value)}
                className="form-control"
              />
            </div>
            <div className="form-group mb-3">
              <label>Alamat</label>
              <input
                type="text"
                value={alamat_siswa}
                onChange={(e) => setAlamat(e.target.value)}
                className="form-control"
              />
            </div>
            <div className="form-group mb-3">
              <label>Tanggal</label>
              <input
                type="date"
                value={tgl_siswa}
                onChange={(e) => setTgl(e.target.value)}
                className="form-control"
              />
            </div>
            <div className="form-group mb-3">
              <label>Jurusan</label>
              <input
                type="text"
                value={jurusan_siswa}
                onChange={(e) => setJurusan(e.target.value)}
                className="form-control"
              />
            </div>
            <button type="submit" className="btn btn-success w-100">
              Simpan Perubahan
              {loading && (
                <div className="text-center my-2 ms-1 d-inline">
                  <div class="spinner-border text-danger" role="status">
                    <span class="visually-hidden">Loading...</span>
                  </div>
                </div>
              )}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default EditSiswa;
