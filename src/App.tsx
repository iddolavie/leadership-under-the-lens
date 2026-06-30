import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AboutInstructor from "./pages/AboutInstructor";
import ProgramOverview from "./pages/ProgramOverview";
import Dashboard from "./pages/Dashboard";
import Insight from "./pages/Insight";
import Submit from "./pages/Submit";
import {
  Exercise1, Exercise2, Exercise3, Exercise4, ExerciseResult,
  Track2Exercise1, Track2Exercise2, Track2Exercise3, Track2Exercise4, Track2Result, Track2Summary,
  Track3Exercise1, Track3Exercise2, Track3Exercise3, Track3Exercise4, Track3Result, Track3Summary,
} from "./pages/exercises";
import { clearAllExercises } from "./lib/storage";

function App() {
  useEffect(() => {
    clearAllExercises();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/AboutInstructor" element={<AboutInstructor />} />
        <Route path="/programoverview" element={<ProgramOverview />} />
        <Route path="/Dashboard" element={<Dashboard />} />
        <Route path="/Insight" element={<Insight />} />
        <Route path="/Submit" element={<Submit />} />

        <Route path="/Exercise1" element={<Exercise1 />} />
        <Route path="/Exercise2" element={<Exercise2 />} />
        <Route path="/Exercise3" element={<Exercise3 />} />
        <Route path="/Exercise4" element={<Exercise4 />} />
        <Route path="/ExerciseResult" element={<ExerciseResult />} />

        <Route path="/Track2Exercise1" element={<Track2Exercise1 />} />
        <Route path="/Track2Exercise2" element={<Track2Exercise2 />} />
        <Route path="/Track2Exercise3" element={<Track2Exercise3 />} />
        <Route path="/Track2Exercise4" element={<Track2Exercise4 />} />
        <Route path="/Track2Result" element={<Track2Result />} />
        <Route path="/Track2Summary" element={<Track2Summary />} />

        <Route path="/Track3Exercise1" element={<Track3Exercise1 />} />
        <Route path="/Track3Exercise2" element={<Track3Exercise2 />} />
        <Route path="/Track3Exercise3" element={<Track3Exercise3 />} />
        <Route path="/Track3Exercise4" element={<Track3Exercise4 />} />
        <Route path="/Track3Result" element={<Track3Result />} />
        <Route path="/Track3Summary" element={<Track3Summary />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
