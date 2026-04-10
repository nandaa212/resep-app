import React, { useState } from "react";
import { ResepProvider, useResep } from "./context/ResepContext";
import NavbarResep from "./components/NavbarResep";
import FilterResep from "./components/FilterResep";
import ResepCard from "./components/ResepCard";
import DetailResep from "./components/DetailResep";
import FavoritPanel from "./components/FavoritPanel";
import { styles } from "./components/Styles";

function AppContent() {
  const { filteredResep, notification } = useResep();
  const [favPanelOpen, setFavPanelOpen] = useState(false);

  return (
    <div style={styles.app}>

      {/* Notifikasi toast */}
      {notification && (
        <div style={styles.toast}>{notification}</div>
      )}

      {/* Komponen 1: NavbarResep */}
      <NavbarResep
        favPanelOpen={favPanelOpen}
        setFavPanelOpen={setFavPanelOpen}
      />

      {/* Komponen 5: DetailResep (modal popup) */}
      <DetailResep />

      {/* Komponen 6: FavoritPanel (sidebar) */}
      <FavoritPanel open={favPanelOpen} />

      {/* Konten utama */}
      <main style={styles.main}>
        <div style={styles.hero}>
          <h1 style={styles.heroTitle}>Resep Masakan Indonesia 🍛</h1>
          <p style={styles.heroSub}>
            Temukan dan simpan resep favoritmu dari dapur Nusantara
          </p>
        </div>

        {/* Komponen 2: FilterResep */}
        <FilterResep />

        {/* Komponen 3: ResepCard dalam grid */}
        {filteredResep.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 0", color: "#aaa" }}>
            <p style={{ fontSize: "2rem" }}>😕</p>
            <p>Resep tidak ditemukan</p>
          </div>
        ) : (
          <div style={styles.grid}>
            {filteredResep.map((resep) => (
              <ResepCard key={resep.id} resep={resep} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

function App() {
  return (
    <ResepProvider>
      <AppContent />
    </ResepProvider>
  );
}

export default App;