import React from "react";
import { useResep } from "../context/ResepContext";
import { styles } from "./Styles";

// KOMPONEN 4: RatingBintang
// Beri rating bintang untuk resep, simpan ke state global ratingMap
const RatingBintang = ({ resepId }) => {
  const { ratingMap, setRating } = useResep();
  const currentRating = ratingMap[resepId] || 0;

  return (
    <div style={styles.ratingWrapper}>
      <div style={styles.ratingLabel}>Beri Rating:</div>
      <div style={styles.stars}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            style={styles.star}
            onClick={() => setRating(resepId, n)}
          >
            {n <= currentRating ? "⭐" : "☆"}
          </button>
        ))}
        {currentRating > 0 && (
          <span style={{ fontSize: "0.82rem", color: "#888", alignSelf: "center", marginLeft: 4 }}>
            ({currentRating}/5)
          </span>
        )}
      </div>
    </div>
  );
};

export default RatingBintang;