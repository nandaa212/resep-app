import React, { createContext, useContext, useState, useMemo } from "react";

export const ResepContext = createContext();

const RESEP_LIST = [
  { id: 1, nama: "Nasi Goreng Spesial", kategori: "Nasi", waktu: 20, porsi: 2, emoji: "🍳", bahan: ["Nasi", "Telur", "Bawang", "Kecap", "Cabai"], deskripsi: "Nasi goreng klasik dengan telur dan bumbu spesial." },
  { id: 2, nama: "Soto Ayam", kategori: "Sup", waktu: 45, porsi: 4, emoji: "🍜", bahan: ["Ayam", "Kunyit", "Serei", "Bawang putih", "Jahe"], deskripsi: "Soto ayam berkuah kuning yang gurih dan hangat." },
  { id: 3, nama: "Rendang Daging", kategori: "Daging", waktu: 120, porsi: 6, emoji: "🥩", bahan: ["Daging sapi", "Santan", "Cabai merah", "Lengkuas", "Serai"], deskripsi: "Rendang khas Padang dengan bumbu rempah yang kaya." },
  { id: 4, nama: "Gado-Gado", kategori: "Sayur", waktu: 30, porsi: 3, emoji: "🥗", bahan: ["Kangkung", "Tauge", "Tempe", "Tahu", "Bumbu kacang"], deskripsi: "Salad sayuran segar dengan saus kacang yang lezat." },
  { id: 5, nama: "Mie Goreng", kategori: "Mie", waktu: 15, porsi: 2, emoji: "🍝", bahan: ["Mie", "Ayam", "Telur", "Kecap manis", "Sayuran"], deskripsi: "Mie goreng gurih dengan topping ayam dan sayuran segar." },
  { id: 6, nama: "Ayam Bakar", kategori: "Daging", waktu: 60, porsi: 4, emoji: "🍗", bahan: ["Ayam", "Kecap", "Bawang putih", "Kemiri", "Cabai"], deskripsi: "Ayam bakar dengan bumbu meresap dan rasa smoky yang nikmat." },
  { id: 7, nama: "Sayur Asem", kategori: "Sayur", waktu: 35, porsi: 5, emoji: "🥬", bahan: ["Jagung", "Kacang panjang", "Labu", "Asam jawa", "Cabai"], deskripsi: "Sayur asem segar dengan cita rasa asam manis yang menyegarkan." },
  { id: 8, nama: "Bubur Ayam", kategori: "Nasi", waktu: 40, porsi: 3, emoji: "🍚", bahan: ["Beras", "Ayam", "Jahe", "Daun bawang", "Kerupuk"], deskripsi: "Bubur lembut dengan topping ayam suwir dan pelengkap." },
];

export const ResepProvider = ({ children }) => {
  const [favorit, setFavorit] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeKategori, setActiveKategori] = useState("Semua");
  const [selectedResep, setSelectedResep] = useState(null);
  const [notification, setNotification] = useState(null);
  const [ratingMap, setRatingMap] = useState({});

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 2500);
  };

  const toggleFavorit = (resep) => {
    const sudahAda = favorit.find((f) => f.id === resep.id);
    if (sudahAda) {
      setFavorit((prev) => prev.filter((f) => f.id !== resep.id));
      showNotification(`💔 ${resep.nama} dihapus dari favorit`);
    } else {
      setFavorit((prev) => [...prev, resep]);
      showNotification(`❤️ ${resep.nama} ditambahkan ke favorit!`);
    }
  };

  const setRating = (id, nilai) => {
    setRatingMap((prev) => ({ ...prev, [id]: nilai }));
    showNotification(`⭐ Rating berhasil disimpan!`);
  };

  const isFavorit = (id) => favorit.some((f) => f.id === id);

  const filteredResep = useMemo(() => {
    return RESEP_LIST.filter((r) => {
      const matchSearch = r.nama.toLowerCase().includes(searchQuery.toLowerCase());
      const matchKat = activeKategori === "Semua" || r.kategori === activeKategori;
      return matchSearch && matchKat;
    });
  }, [searchQuery, activeKategori]);

  return (
    <ResepContext.Provider
      value={{
        favorit, toggleFavorit, isFavorit,
        searchQuery, setSearchQuery,
        activeKategori, setActiveKategori,
        filteredResep,
        selectedResep, setSelectedResep,
        notification,
        ratingMap, setRating,
      }}
    >
      {children}
    </ResepContext.Provider>
  );
};

export const useResep = () => useContext(ResepContext);