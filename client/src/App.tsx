import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import LogWorkout from "./pages/LogWorkout";
import LogDemographics from "./pages/LogDemographics";
import "./App.css";

type Page = "dashboard" | "logWorkout" | "logDemographics";

export default function App() {
  const [page, setPage] = useState<Page>("dashboard");
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div className="app">
      <header>
        <h1>My Fitness Tracker</h1>
        <nav>
          <button
            className={page === "dashboard" ? "active" : ""}
            onClick={() => setPage("dashboard")}
          >
            Dashboard
          </button>
          <button
            className={page === "logWorkout" ? "active" : ""}
            onClick={() => setPage("logWorkout")}
          >
            Log Workout
          </button>
          <button
            className={page === "logDemographics" ? "active": ""}
            onClick={() => setPage("logDemographics")}
          >
            Log Demographics
          </button>
        </nav>
      </header>
      <main>
        {page === "dashboard" && <Dashboard key={refreshKey} />}
        {page === "logWorkout" && (
          <LogWorkout
            onLogged={() => {
              setRefreshKey((k) => k + 1);
              setPage("dashboard");
            }}
          />
        )}
        {page === "logDemographics" && (
          <LogDemographics
            onLogged={() => {
              setRefreshKey((k) => k + 1);
              setPage("dashboard");
            }}
          />
        )}
      </main>
    </div>
  );
}
