"use client";



export default function DataManagement({
  onExport,
  onClear,
}: {
  onExport: () => void;
  onClear: () => void;
}) {

 function exportBackup() {
  const backup = {
    products: JSON.parse(localStorage.getItem("products") || "[]"),
    transactions: JSON.parse(localStorage.getItem("transactions") || "[]"),
    notes: JSON.parse(localStorage.getItem("notes") || "[]"),
    settings: JSON.parse(localStorage.getItem("settings") || "{}"),
  };

  const blob = new Blob(
    [JSON.stringify(backup, null, 2)],
    { type: "application/json" }
  );

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = "warehouse-backup.json";
  link.click();

  URL.revokeObjectURL(url);

  onExport(); // <-- Show the toast
}

  function clearData() {
    onClear();
  }

  return (
    <div style={card}>
      <h2>Data Management</h2>

      <button
        style={exportButton}
        onClick={exportBackup}
      >
        Export Backup
      </button>

      <button
        style={deleteButton}
        onClick={clearData}
      >
        Clear All Data
      </button>

    </div>
  );
}

const card = {
  background: "#1E293B",
  padding: 20,
  borderRadius: 12,
};

const exportButton = {
  padding: "10px 18px",
  background: "#16A34A",
  color: "white",
  border: "none",
  borderRadius: 8,
  cursor: "pointer",
  marginRight: 12,
};

const deleteButton = {
  padding: "10px 18px",
  background: "#DC2626",
  color: "white",
  border: "none",
  borderRadius: 8,
  cursor: "pointer",
};