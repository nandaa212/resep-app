import React from "react";
import { useResep } from "../context/ResepContext";
import { styles } from "./Styles";

// KOMPONEN 6: FavoritPanel
// Sidebar daftar resep favorit, mengakses state global favorit
const FavoritPanel = ({ open }) => {
  const { favorit, toggleFavorit } = useResep();

  if (!open) return null;

  return (
    <div style={styles.favPanel}>
      <div style={styles.favTitle}>❤️ Resep Favorit</div>

      {favorit.length === 0 ? (
        <div style={styles.emptyFav}>
          <div style={{ fontSize: "2.5rem", marginBottom: 10 }}>🍽️</div>
          <div>Belum ada resep favorit</div>
          <div style={{ fontSize: "0.82rem", marginTop: 4 }}>
            Tap tombol "Simpan Favorit" di kartu resep!
          </div>
        </div>
      ) : (
        favorit.map((r) => (
          <div key={r.id} style={styles.favItem}>
            <span style={{ fontSize: "1.6rem" }}>{r.emoji}</span>
            <div>
              <div style={styles.favItemName}>{r.nama}</div>
              <div style={styles.favItemKat}>
                {r.kategori} · {r.waktu} menit
              </div>
            </div>
            <button
              style={styles.removeFavBtn}
              onClick={() => toggleFavorit(r)}
            >
              ✕
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default FavoritPanel;