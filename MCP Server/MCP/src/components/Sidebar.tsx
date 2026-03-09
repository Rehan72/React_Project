import React from "react";

const Sidebar: React.FC = () => (
  <aside style={{ width: "200px", background: "#eee", height: "100%", padding: "1rem" }}>
    <nav>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li>Home</li>
        <li>Dashboard</li>
        <li>Settings</li>
      </ul>
    </nav>
  </aside>
);

export default Sidebar;
