import React from "react";
import { useResep } from "../context/ResepContext";
import { styles } from "./Styles";

// KOMPONEN 3: ResepCard
// Kartu resep, akses state global favorit & selectedResep tanpa props
const ResepCard = ({ resep }) => {
  const { toggleFavorit, isFavorit, setSelectedResep } = useResep();
  const sudahFavorit = isFavorit(resep.id);

  return (
    <div style={styles.card} onClick={() => setSelectedResep(resep)}>
      <div style={styles.cardHeader}>{resep.emoji}</div>
      <div style={styles.cardBody}>
        <div style={styles.cardKat}>{resep.kategori}</div>
        <div style={styles.cardNama}>{resep.nama}</div>
        <div style={styles.cardMeta}>
          <span>⏱ {resep.waktu} menit</span>
          <span>🍽 {resep.porsi} porsi</span>
        </div>
        <button
          style={{
            ...styles.favToggleBtn,
            background: sudahFavorit ? "#ffe0e0" : "#fff3e0",
            color: sudahFavorit ? "#c0392b" : "#e85d04",
            border: `1.5px solid ${sudahFavorit ? "#ffb3b3" : "#ffd7ba"}`,
          }}
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorit(resep);
          }}
        >
          {sudahFavorit ? "❤️ Hapus Favorit" : "🤍 Simpan Favorit"}
        </button>
      </div>
    </div>
  );
};

export default ResepCard;