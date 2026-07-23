"use client";

export default function ProductToolbar({
  onAdd,
  search,
  setSearch,
  category,
  setCategory,
}: {
  onAdd: () => void;

  search: string;
  setSearch: (value: string) => void;

  category: string;
  setCategory: (value: string) => void;

}) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 12,
        justifyContent: "space-between",
        marginBottom: 20,
        alignItems: "center",
      }}
    >

      <h2>
        Inventaris
      </h2>


      <div
        style={{
          display: "flex",
          gap: 10,
          flexWrap: "wrap",
        }}
      >

        <input
          placeholder="Cari produk..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          style={input}
        />


        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
          style={select}
        >
          <option value="all">
            Semua kategori
          </option>

          <option value="ATK">
            ATK
          </option>

          <option value="Clothes">
            Pakaian
          </option>

          <option value="Sandals">
            Sendal
          </option>

          <option value="Shoes">
            Sepatu
          </option>

</select>

        <button
          onClick={onAdd}
          style={button}
        >
          + Tambah Produk
        </button>

      </div>

    </div>
  );
}


const input = {
  padding: "10px 12px",
  borderRadius: 8,
  border: "1px solid #334155",
  background: "#111827",
  color: "white",
};


const select = {
  padding: "10px",
  borderRadius: 8,
  background: "#111827",
  color: "white",
};


const button = {
  padding: "10px 18px",
  border: "none",
  borderRadius: 8,
  background: "#2563EB",
  color: "white",
  cursor: "pointer",
};