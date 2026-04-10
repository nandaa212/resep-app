import React from "react";
import { useResep } from "../context/ResepContext";
import { styles } from "./Styles";

// KOMPONEN 1: NavbarResep
// Menampilkan navbar dengan tombol favorit yang terhubung ke state global
const NavbarResep = ({ favPanelOpen, setFavPanelOpen }) => {
  const { favorit } = useResep();

  return (
    <nav style={styles.navbar}>
      <div style={styles.navBrand}>
        <span style={{ fontSize: "1.6rem" }}>👨‍🍳</span>
        <span style={styles.navTitle}>ResepKu</span>
      </div>
      <button
        style={{
          ...styles.favBtn,
          background: favPanelOpen ? "rgba(255,255,255,0.2)" : "transparent",
        }}
        onClick={() => setFavPanelOpen((prev) => !prev)}
      >
        ❤️ Favorit
        {favorit.length > 0 && (
          <span style={styles.badge}>{favorit.length}</span>
        )}
      </button>
    </nav>
  );
};

export default NavbarResep;