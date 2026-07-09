import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./Components/Layout";
import Dashboard from "./Pages/Dashboard";
import LogInteraction from "./Components/LogInteraction";
import History from "./Pages/History";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Layout>
            <Dashboard />
          </Layout>
        }
      />

      <Route
        path="/interaction"
        element={
          <Layout>
            <LogInteraction />
          </Layout>
        }
      />
       <Route path="/history" element={<History />} />
    </Routes>
  );
}

export default App;