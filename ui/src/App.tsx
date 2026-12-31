import styles from './App.module.css'
import { BrowserRouter, Routes, Route, Link } from "react-router";
import EnergyDashboard from './pages/EnergyDashboard/EnergyDashboard';
import AcDashboard from './pages/AcDashboard/AcDashboard';
import MainDashboard from './pages/MainDashboard/MainDashboard';
import NavBar from './components/NavBar/NavBar';

function App() {


  return (
    <div className={styles.app}>
      <BrowserRouter>
        <NavBar />
        <div className={styles.content}>
          <Routes>
            <Route path="/" element={<MainDashboard />} />
            <Route path="/energy" element={<EnergyDashboard />} />
            <Route path="/ac" element={<AcDashboard />} />
          </Routes>
        </div>
      </BrowserRouter>
    </div>
  )
}

export default App;
