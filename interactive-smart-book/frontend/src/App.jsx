import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Simulations from './pages/Simulations';
import APSimulation from './components/simulation/ap/ApSimulation';
import ElectricitySimulation from './components/simulation/electricity/ElectricitySimulation';
import MapSimulation from './components/simulation/map/MapSimulation';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />

        {/* Simulation Routes */}
        <Route path="/practice" element={<Simulations />} />
        <Route path="/simulations/ap" element={<APSimulation />} />
        <Route path="/simulations/electricity" element={<ElectricitySimulation />} />
        <Route path="/simulations/map" element={<MapSimulation />} />

        {/* Placeholders */}
        <Route path="/chapters" element={<div className="p-10">Chapters Page (Coming Soon)</div>} />
        <Route path="/analytics" element={<div className="p-10">Analytics Page (Coming Soon)</div>} />
      </Routes>
    </Router>
  );
}

export default App;
