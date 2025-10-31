import { BrowserRouter, Routes, Route } from 'react-router-dom';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
import Challenges from './pages/Challenges';
import Rewards from './pages/Rewards';
import Profile from './pages/Profile';
import Exercise from './pages/Exercise';
import Diet from './pages/Diet';
import Leaderboard from './pages/Leaderboard';
import Settings from './pages/Settings';
import Missions from './pages/Missions';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/challenges" element={<Challenges />} />
            <Route path="/missions" element={<Missions />} />
            <Route path="/rewards" element={<Rewards />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/exercise" element={<Exercise />} />
            <Route path="/diet" element={<Diet />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
        <BottomNav />
      </div>
    </BrowserRouter>
  );
}

export default App;
