import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingScreen from './pages/LandingScreen';
import AuthScreen from './pages/auth/AuthScreen';
import QuizFlow from './pages/quiz/QuizFlow';
import ResultsScreen from './pages/results/ResultsScreen';
import GravityMapScreen from './pages/map/GravityMapScreen';
import HangoutPlannerScreen from './pages/hangout/HangoutPlannerScreen';
import ReportScreen from './pages/ReportScreen';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#020617]">
        <Routes>
          <Route path="/" element={<LandingScreen />} />
          <Route path="/signup" element={<AuthScreen />} />
          <Route path="/login" element={<AuthScreen />} />
          <Route path="/quiz" element={<QuizFlow />} />
          <Route path="/results" element={<ResultsScreen />} />
          <Route path="/map" element={<GravityMapScreen />} />
          <Route path="/hangout" element={<HangoutPlannerScreen />} />
          <Route path="/report" element={<ReportScreen />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
