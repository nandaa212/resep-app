import React from "react";
import { useResep } from "../context/ResepContext";
import { styles } from "./Styles";
import RatingBintang from "./RatingBintang";

// KOMPONEN 5: DetailResep
// Modal popup detail resep, mengakses state global selectedResep
const DetailResep = () => {
  const { selectedResep, setSelectedResep, toggleFavorit, isFavorit } = useResep();

  if (!selectedResep) return null;

  const sudahFavorit = isFavorit(selectedResep.id);

  return (
    <div style={styles.overlay} onClick={() => setSelectedResep(null)}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div style={styles.modalEmoji}>{selectedResep.emoji}</div>
        <div style={styles.modalKat}>{selectedResep.kategori}</div>
        <div style={styles.modalNama}>{selectedResep.nama}</div>
        <p style={styles.modalDesc}>{selectedResep.deskripsi}</p>

        <div style={styles.modalMeta}>
          <span style={styles.metaChip}>⏱ {selectedResep.waktu} menit</span>
          <span style={styles.metaChip}>🍽 {selectedResep.porsi} porsi</span>
        </div>

        <div style={styles.bahanTitle}>🧂 Bahan-bahan:</div>
        <ul style={styles.bahanList}>
          {selectedResep.bahan.map((b, i) => (
            <li key={i} style={styles.bahanItem}>{b}</li>
          ))}
        </ul>

        {/* Komponen 4 dipakai di dalam Komponen 5 */}
        <RatingBintang resepId={selectedResep.id} />

        <button
          style={{
            ...styles.favToggleBtn,
            background: sudahFavorit ? "#ffe0e0" : "#fff3e0",
            color: sudahFavorit ? "#c0392b" : "#e85d04",
            border: `1.5px solid ${sudahFavorit ? "#ffb3b3" : "#ffd7ba"}`,
            width: "100%",
            padding: "10px",
            borderRadius: 10,
            cursor: "pointer",
            fontWeight: 700,
            marginTop: 12,
          }}
          onClick={() => toggleFavorit(selectedResep)}
        >
          {sudahFavorit ? "❤️ Hapus dari Favorit" : "🤍 Simpan ke Favorit"}
        </button>

        <button style={styles.closeBtn} onClick={() => setSelectedResep(null)}>
          Tutup
        </button>
      </div>
    </div>
  );
};

export default DetailResep;