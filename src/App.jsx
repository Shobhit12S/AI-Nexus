import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ResearchForm from "./components/ResearchForm";
import ResearchList from "./components/ResearchList";
import ResearchDetail from "./components/ResearchDetail";

function App() {
  const handleRefresh = () => window.location.reload();

  return (
    <Router>
      <div style={{ padding: "20px", fontFamily: "Arial" }}>
        <h1>AI Research Agent</h1>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <ResearchForm onSubmit={handleRefresh} />
                <ResearchList />
              </>
            }
          />
          <Route path="/detail/:id" element={<ResearchDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
