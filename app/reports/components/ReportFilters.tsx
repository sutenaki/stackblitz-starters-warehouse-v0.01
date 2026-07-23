"use client";

export default function ReportFilters({
  date,
  setDate,
  type,
  setType,
}: {
  date: string;
  setDate: (value: string) => void;
  type: string;
  setType: (value: string) => void;
}) {
  return (
    <div style={card}>

      <select
        style={input}
        value={date}
        onChange={(e) => setDate(e.target.value)}
      >
        <option value="all">
          Semua Waktu
        </option>

        <option value="today">
          Hari ini
        </option>

        <option value="yesterday">
          Kemarin
        </option>

        <option value="week">
          Minggu Ini
        </option>

        <option value="month">
          Bulan Ini
        </option>
      </select>


      <select
        style={input}
        value={type}
        onChange={(e) => setType(e.target.value)}
      >
        <option value="all">
          Semua Transaksi
        </option>

        <option value="IN">
         Stok Masuk
        </option>

        <option value="OUT">
          Stok Keluar
        </option>
      </select>


      <button style={button}>
        Export CSV
      </button>

    </div>
  );
}


const card = {
  background: "#1E293B",
  padding: 20,
  borderRadius: 12,
  marginBottom: 20,
  display: "flex",
  gap: 12,
  alignItems: "center",
  flexWrap: "wrap" as const,
};


const input = {
  padding: "10px 14px",
  borderRadius: 8,
  border: "1px solid #334155",
  background: "#0F172A",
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