"use client";

import { useEffect, useState } from "react";

export default function WarehouseSettings({
  onSaved,
}: {
  onSaved: () => void;
}) {
  const [threshold, setThreshold] = useState(5);

  useEffect(() => {
    const settings = JSON.parse(
      localStorage.getItem("settings") || "{}"
    );

    setThreshold(settings.threshold ?? 5);
  }, []);

  function save() {
    const settings = JSON.parse(
      localStorage.getItem("settings") || "{}"
    );
  
    settings.threshold = threshold;
  
    localStorage.setItem(
      "settings",
      JSON.stringify(settings)
    );
  
    onSaved(); // <-- Show the toast
  }

  return (
    <div style={card}>
      <h2>Inventory</h2>

      <div style={{ marginTop: 16 }}>
        <label>Low Stock Warning Threshold</label>

        <input
          type="number"
          value={threshold}
          onChange={(e) =>
            setThreshold(Number(e.target.value))
          }
          style={input}
        />
      </div>

      <button style={button} onClick={save}>
        Save
      </button>
    </div>
  );
}

const card = {
  background: "#1E293B",
  padding: 20,
  borderRadius: 12,
  marginBottom: 24,
};

const input = {
  width: "100%",
  padding: 10,
  marginTop: 8,
  background: "#0F172A",
  color: "white",
  border: "1px solid #334155",
  borderRadius: 8,
};

const button = {
  marginTop: 20,
  padding: "10px 18px",
  background: "#2563EB",
  color: "white",
  border: "none",
  borderRadius: 8,
  cursor: "pointer",
};