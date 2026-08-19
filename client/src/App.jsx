import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Problems from "./pages/Problems";
import AddProblem from "./pages/AddProblem";
import EditProblem from "./pages/EditProblem";
import RecordAttempts from "./pages/RecordAttempts";
import AttemptHistory from "./pages/AttemptHistory";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Sidebar />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/problems" element={<Problems />} />
            <Route path="/add-problem" element={<AddProblem />} />
            <Route path="/edit-problem/:id" element={<EditProblem />}/>
            <Route path="/problems/:id/attempt" element={<RecordAttempts />}/>
            <Route path="/problems/:id/attempts" element={<AttemptHistory />}/>
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;