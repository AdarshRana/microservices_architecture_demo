import { BrowserRouter, Routes, Route } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import VerifyPage from "./pages/VerifyPage";
import SuccessPage from "./pages/SuccessPage";
import FailurePage from "./pages/FailurePage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />

        <Route path="/verify" element={<VerifyPage />} />

        <Route
          path="/success"
          element={<SuccessPage />}
        />

        <Route
        path="/failure"
        element={<FailurePage />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;