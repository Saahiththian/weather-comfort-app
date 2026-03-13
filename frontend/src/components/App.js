import React from "react";
import WeatherDashboard from "./WeatherDashboard";
import { useAuth0 } from "@auth0/auth0-react";
import bg from "../assets/weather-bg.png";

function App() {

  const { isLoading, isAuthenticated, loginWithRedirect, logout, user } = useAuth0();

  if (isLoading) return <h2>Loading...</h2>;

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        minHeight: "100vh",
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >

      {!isAuthenticated ? (
        <div
          style={{
            textAlign: "center",
            paddingTop: "150px",
            color: "white",
            background: "rgba(0,0,0,0.4)",
            minHeight: "100vh"
          }}
        >
          <h1>🌤 Weather Comfort Dashboard</h1>
          <p>Discover the most comfortable cities</p>

          <button
            onClick={() => loginWithRedirect()}
            style={{
              padding: "12px 25px",
              fontSize: "16px",
              background: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Login
          </button>
        </div>

      ) : (

        <div style={{ background:"rgba(255,255,255,0.9)", minHeight:"100vh" }}>

          {/* HEADER */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "15px 30px",
              background: "#1e293b",
              color: "white",
            }}
          >
            <h2>🌤 Comfort Index Dashboard</h2>

            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <img
                src={user.picture}
                alt="profile"
                style={{ width: "35px", borderRadius: "50%" }}
              />

              <span>{user.name}</span>

              <button
                onClick={() =>
                  logout({ logoutParams: { returnTo: window.location.origin } })
                }
                style={{
                  padding: "6px 12px",
                  background: "#ef4444",
                  border: "none",
                  color: "white",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                Logout
              </button>
            </div>
          </div>

          <div style={{ padding: "30px" }}>
            <WeatherDashboard />
          </div>

        </div>
      )}
    </div>
  );
}

export default App;