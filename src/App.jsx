import Navbar from "./components/Navbar";
import AppRoutes from "./components/AppRoutes";
import { BrowserRouter } from "react-router-dom";
// import './App.css'

function App() {
  return (
    <div>
      <BrowserRouter basename="/">
        <Navbar />
        <AppRoutes />
      </BrowserRouter>
    </div>
  );
}

export default App;
