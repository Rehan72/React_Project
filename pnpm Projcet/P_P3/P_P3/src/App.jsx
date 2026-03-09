import { useState, Suspense, Activity } from "react";
import Dashboard from "./components/Dashboard";
import Profile from "./components/Profile";
import BackgroundScreen from "./components/BackgroundScreen";
import ScrollCounter from "./components/ScrollCounter";
import AutoCacheUser from "./components/AutoCacheUser";

export default function App() {
  const [tab, setTab] = useState("dashboard");

  return (
    <div style={{ padding: 20 }}>
      <h1>React 19.2 Demo Project</h1>

      <button onClick={() => setTab("dashboard")}>Dashboard</button>
      <button onClick={() => setTab("profile")}>Profile</button>

      <hr />

      {/* All screens stay mounted, but inactive ones are hidden */}
      <Activity mode={tab === "dashboard" ? "visible" : "hidden"}>
        <Dashboard />
      </Activity>

      <Activity mode={tab === "profile" ? "visible" : "hidden"}>
        <Profile />
      </Activity>

      <hr />
      <h2>Scroll Counter (useEffectEvent)</h2>
      <ScrollCounter />

      <hr />
      <h2>Cached User (cacheSignal)</h2>
      {/* <AutoCacheUser /> */}
    </div>
  );
}
