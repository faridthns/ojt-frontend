import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "../App.css";
import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function DataLayanan() {
  const [loading, setLoading] = useState(false);
  const [siswa, setSiswa] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = () => {
    setLoading(true);
    axios
      .get("http://localhost:3000/api/siswa")
      .then((resp) => {
        setSiswa(resp.data);
        setLoading(false);
        
      })
      .catch((err) => {
        alert(err);
        setLoading(false);
      });
  };

  // Hapus Movie
  const handleDelete = async (kode_siswa) => {
    if (window.confirm("Yakin mau hapus ini?")) {
      try {
        await axios.delete(`http://localhost:3000/api/siswa/${kode_siswa}`);
        fetchData();
        alert("siswa berhasil dihapus!");
      } catch (err) {
        alert(err);
      }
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
    <div className="card-header">
      <div className="card-header">
        <h1>📄 Data Siswa</h1>
      </div>
      <div className="card-body w-max mx-auto py-5">
        <div className="mb-2 d-flex justify-content-end">
          <Link className="nav-link" to="/tambah">
            <button className="btn btn-success" type="button">
              Tambah
            </button>
          </Link>
        </div>
        <div
          className="table-responsive fade-in border border-2 border-secondary shadow"
          style={{ maxHeight: "300px", overflowY: "Nn" }}
        >
          <table className="table text-center">
            <thead>
              <tr>
                <td scope="col" className="fw-bold">
                  No
                </td>
                <td scope="col" className="fw-bold">
                  Nama
                </td>
                <td scope="col" className="fw-bold">
                  Alamat
                </td>
                <td scope="col" className="fw-bold">
                  Tanggal
                </td>
                <td scope="col" className="fw-bold">
                  Jurusan
                </td>
                <td scope="col" className="fw-bold">
                  Aksi
                </td>
              </tr>
            </thead>
            <tbody>
              {siswa.map((item, index) => (
                <tr key={item.kode_siswa}>
                  <td>{index + 1}</td>
                  <td>{item.nama_siswa}</td>
                  <td>{item.alamat_siswa}</td>
                  <td>{item.tgl_siswa}</td>
                  <td>{item.jurusan_siswa}</td>
                  <td>
                    <Link className="nav-link d-inline" to={`/edit/${item.kode_siswa}`}>
                      <button className="btn btn-warning me-2">Edit</button>
                    </Link>
                    <button
                      className="btn btn-danger"
                      onClick={() => handleDelete(item.kode_siswa)}
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default DataLayanan;
