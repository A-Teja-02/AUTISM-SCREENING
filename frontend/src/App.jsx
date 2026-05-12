import { BrowserRouter, Routes, Route } from "react-router-dom";
import CameraPage from "./pages/CameraPage";
import ResultsPage from "./pages/ResultsPage";
import LandingPage from "./pages/LandingPage";
import AssessmentPage from "./pages/AssessmentPage";
import QuestionnairePage from "./pages/QuestionnairePage";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<LandingPage />}
        />

        <Route
          path="/assessment"
          element={<AssessmentPage />}
        />

        <Route
          path="/questionnaire"
          element={<QuestionnairePage />}
        />
   <Route
  path="/camera"
  element={<CameraPage />}
/>
<Route
  path="/results"
  element={<ResultsPage />}
/>

      </Routes>

    </BrowserRouter>
  );
}

export default App;