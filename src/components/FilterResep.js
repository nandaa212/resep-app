import React from "react";
import { useResep } from "../context/ResepContext";
import { styles } from "./Styles";

// KOMPONEN 2: FilterResep
// Search bar + filter kategori, mengakses state global searchQuery & activeKategori
const FilterResep = () => {
  const { searchQuery, setSearchQuery, activeKategori, setActiveKategori } = useResep();
  const kategoriList = ["Semua", "Nasi", "Mie", "Sup", "Daging", "Sayur"];

  return (
    <div style={styles.searchSection}>
      <div style={styles.searchWrapper}>
        <span style={styles.searchIcon}>🔍</span>
        <input
          type="text"
          placeholder="Cari resep makanan..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={styles.searchInput}
        />
        {searchQuery && (
          <button style={styles.clearBtn} onClick={() => setSearchQuery("")}>
            ✕
          </button>
        )}
      </div>
      <div style={styles.kategoriRow}>
        {kategoriList.map((kat) => (
          <button
            key={kat}
            style={{
              ...styles.katBtn,
              background: activeKategori === kat ? "#e85d04" : "transparent",
              color: activeKategori === kat ? "#fff" : "#888",
              borderColor: activeKategori === kat ? "#e85d04" : "#ffd7ba",
            }}
            onClick={() => setActiveKategori(kat)}
          >
            {kat}
          </button>
        ))}
      </div>
    </div>
  );
};

export default FilterResep;