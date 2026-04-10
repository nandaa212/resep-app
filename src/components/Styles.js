export const styles = {
  // App
  app: {
    fontFamily: "'Segoe UI', sans-serif",
    minHeight: "100vh",
    background: "#fffbf5",
  },

  // Navbar
  navbar: {
    background: "#e85d04",
    padding: "14px 28px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  navBrand: { display: "flex", alignItems: "center", gap: 10 },
  navTitle: { color: "#fff", fontSize: "1.3rem", fontWeight: 700, letterSpacing: 1 },
  favBtn: {
    color: "#fff",
    border: "2px solid rgba(255,255,255,0.5)",
    padding: "8px 18px",
    borderRadius: 25,
    cursor: "pointer",
    fontSize: "0.9rem",
    fontWeight: 600,
    background: "transparent",
    position: "relative",
  },
  badge: {
    background: "#fff",
    color: "#e85d04",
    borderRadius: "50%",
    padding: "2px 7px",
    fontSize: "0.75rem",
    position: "absolute",
    top: -6,
    right: -6,
    fontWeight: 700,
  },

  // Main
  main: { maxWidth: 1100, margin: "0 auto", padding: "20px 20px 60px" },
  hero: { textAlign: "center", padding: "40px 0 24px" },
  heroTitle: { fontSize: "2.2rem", fontWeight: 800, color: "#370617", margin: 0 },
  heroSub: { color: "#888", marginTop: 8, fontSize: "1rem" },

  // SearchBar
  searchSection: { marginBottom: 28 },
  searchWrapper: { position: "relative", marginBottom: 14 },
  searchIcon: {
    position: "absolute", left: 14, top: "50%",
    transform: "translateY(-50%)", fontSize: "1rem",
  },
  searchInput: {
    width: "100%", padding: "13px 44px", borderRadius: 12,
    border: "2px solid #ffd7ba", fontSize: "0.95rem",
    outline: "none", background: "#fff", boxSizing: "border-box",
  },
  clearBtn: {
    position: "absolute", right: 14, top: "50%",
    transform: "translateY(-50%)", background: "none",
    border: "none", cursor: "pointer", fontSize: "1rem", color: "#999",
  },
  kategoriRow: { display: "flex", gap: 10, flexWrap: "wrap" },
  katBtn: {
    padding: "7px 18px", borderRadius: 20, border: "2px solid",
    cursor: "pointer", fontWeight: 600, fontSize: "0.85rem",
  },

  // ResepCard
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
    gap: 20,
  },
  card: {
    background: "#fff", borderRadius: 18, overflow: "hidden",
    boxShadow: "0 2px 16px rgba(232,93,4,0.08)",
    border: "1.5px solid #ffd7ba", cursor: "pointer",
    transition: "transform 0.2s",
  },
  cardHeader: {
    background: "#fff3e0", padding: "20px",
    textAlign: "center", fontSize: "3rem",
  },
  cardBody: { padding: "14px 16px" },
  cardKat: {
    fontSize: "0.72rem", color: "#e85d04", fontWeight: 700,
    textTransform: "uppercase", letterSpacing: 1, marginBottom: 4,
  },
  cardNama: { fontWeight: 700, color: "#370617", fontSize: "1rem", marginBottom: 8 },
  cardMeta: { display: "flex", gap: 12, fontSize: "0.8rem", color: "#888", marginBottom: 12 },
  favToggleBtn: {
    width: "100%", border: "none", padding: "9px",
    borderRadius: 10, cursor: "pointer", fontWeight: 700, fontSize: "0.88rem",
  },

  // Detail Modal
  overlay: {
    position: "fixed", inset: 0,
    background: "rgba(0,0,0,0.5)", zIndex: 150,
    display: "flex", alignItems: "center", justifyContent: "center",
    padding: 20,
  },
  modal: {
    background: "#fff", borderRadius: 20, width: "100%",
    maxWidth: 500, maxHeight: "85vh", overflowY: "auto", padding: 28,
  },
  modalEmoji: { fontSize: "4rem", textAlign: "center", marginBottom: 12 },
  modalKat: { fontSize: "0.75rem", color: "#e85d04", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 },
  modalNama: { fontSize: "1.4rem", fontWeight: 800, color: "#370617", margin: "4px 0 10px" },
  modalDesc: { color: "#666", fontSize: "0.9rem", lineHeight: 1.6, marginBottom: 16 },
  modalMeta: { display: "flex", gap: 16, marginBottom: 16 },
  metaChip: {
    background: "#fff3e0", padding: "6px 14px", borderRadius: 20,
    fontSize: "0.82rem", color: "#e85d04", fontWeight: 600,
  },
  bahanTitle: { fontWeight: 700, color: "#370617", marginBottom: 8 },
  bahanList: { listStyle: "none", padding: 0, display: "flex", flexWrap: "wrap", gap: 8 },
  bahanItem: {
    background: "#fffbf5", border: "1px solid #ffd7ba",
    borderRadius: 8, padding: "4px 12px", fontSize: "0.82rem", color: "#555",
  },
  closeBtn: {
    width: "100%", background: "#e85d04", color: "#fff",
    border: "none", padding: "12px", borderRadius: 12,
    fontWeight: 700, fontSize: "0.95rem", cursor: "pointer", marginTop: 20,
  },

  // RatingBintang
  ratingWrapper: { margin: "16px 0" },
  ratingLabel: { fontSize: "0.85rem", color: "#555", marginBottom: 6, fontWeight: 600 },
  stars: { display: "flex", gap: 4 },
  star: { fontSize: "1.4rem", cursor: "pointer", background: "none", border: "none" },

  // FavoritPanel
  favPanel: {
    position: "fixed", top: 0, right: 0, width: 340,
    height: "100vh", background: "#fff", zIndex: 200,
    transition: "transform 0.3s ease", overflowY: "auto",
    padding: "24px 20px", borderLeft: "2px solid #ffd7ba",
  },
  favTitle: { margin: "0 0 16px", fontSize: "1.1rem", color: "#370617", fontWeight: 800 },
  favItem: {
    display: "flex", alignItems: "center", gap: 10,
    padding: "10px 12px", background: "#fffbf5",
    borderRadius: 12, marginBottom: 10,
    border: "1px solid #ffd7ba",
  },
  favItemName: { fontSize: "0.88rem", fontWeight: 700, color: "#370617" },
  favItemKat: { fontSize: "0.75rem", color: "#e85d04" },
  removeFavBtn: {
    background: "none", border: "none", color: "#ccc",
    cursor: "pointer", fontSize: "1rem", marginLeft: "auto",
  },

  // EmptyFav
  emptyFav: { textAlign: "center", padding: "40px 0", color: "#aaa" },

  // Toast
  toast: {
    position: "fixed", bottom: 30, left: "50%",
    transform: "translateX(-50%)", background: "#370617",
    color: "#fff", padding: "12px 24px", borderRadius: 30,
    fontWeight: 600, zIndex: 999, fontSize: "0.9rem",
    whiteSpace: "nowrap",
  },
};