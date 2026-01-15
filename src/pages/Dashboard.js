import { Outlet, NavLink } from "react-router";

function Dashboard() {
  const linkStyle = ({ isActive }) => ({
    display: "block",
    padding: "12px 16px",
    textDecoration: "none",
    color: isActive ? "#fff" : "#333",
    background: isActive ? "#2563eb" : "transparent",
    borderRadius: "6px",
    marginBottom: "8px",
    fontWeight: "500"
  });

  return (
    <div style={{ display: "flex",height:"69vh" }}>
      
    
      <aside
        style={{
          width: "220px",
          background: "#f4f4f5",
          padding: "20px",
          borderRight: "1px solid #ddd"
        }}
      >
        <h2 style={{ marginBottom: "20px" }}>Dashboard</h2>

        <NavLink to="analytics" style={linkStyle}>
          Analytics
        </NavLink>

        <NavLink to="settings" style={linkStyle}>
          Settings
        </NavLink>

        <NavLink to="profile" style={linkStyle}>
          Profile
        </NavLink>
      </aside>


      <main style={{ flex: 1, padding: "30px" }}>
        <Outlet />
      </main>

    </div>
  );
}

export default Dashboard;
