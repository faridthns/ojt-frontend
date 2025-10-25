import { Routes, Route } from "react-router-dom";
import Beranda from "./Beranda";
import EditSiswa from "./EditSiswa";
import TambahSiswa from "./TambahSiswa";

function AppRoutes() {
  return (
    <div className="container">
      <div className="card my-5 shadow" style={{height: "600px"}}>
        <Routes>
          <Route path="/" element={<Beranda />} />
          <Route path="/tambah" element={<TambahSiswa />} />
          <Route path="/edit/:id" element={<EditSiswa />} />
        </Routes>
      </div>
    </div>
  );
}

export default AppRoutes;
