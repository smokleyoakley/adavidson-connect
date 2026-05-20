function App() {
  return (
    <div
      style={{
        backgroundColor: "#0f172a",
        color: "white",
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif",
        padding: "80px",
      }}
    >
      <h1
        style={{
          fontSize: "72px",
          marginBottom: "10px",
        }}
      >
        Davidson Connect
      </h1>

      <p
        style={{
          fontSize: "24px",
          color: "#94a3b8",
          marginBottom: "50px",
        }}
      >
        Systems Engineering • Homelab • Media Services • Gaming
      </p>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            backgroundColor: "#1e293b",
            padding: "30px",
            borderRadius: "20px",
            width: "300px",
          }}
        >
          <h2>Infrastructure</h2>

          <p style={{ color: "#cbd5e1" }}>
            Self-hosted services, networking, Cloudflare tunnels, VPN routing,
            and server management.
          </p>
        </div>

        <div
          style={{
            backgroundColor: "#1e293b",
            padding: "30px",
            borderRadius: "20px",
            width: "300px",
          }}
        >
          <h2>Media Stack</h2>

          <p style={{ color: "#cbd5e1" }}>
            Plex, Jellyseerr, Sonarr, Radarr, qBittorrent, and automated media
            workflows.
          </p>
        </div>

        <div
          style={{
            backgroundColor: "#1e293b",
            padding: "30px",
            borderRadius: "20px",
            width: "300px",
          }}
        >
          <h2>Gaming</h2>

          <p style={{ color: "#cbd5e1" }}>
            Sunshine streaming, Moonlight clients, emulation, handheld gaming,
            and high-performance PC builds.
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;