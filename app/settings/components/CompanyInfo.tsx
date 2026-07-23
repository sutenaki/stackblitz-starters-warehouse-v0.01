"use client";

export default function CompanyInfo() {
  return (
    <div style={card}>
      <h2 style={title}>
        Warehouse Information
      </h2>

      <InfoRow
        label="Company Name"
        value="Mutiagra Grosir"
      />

      <InfoRow
        label="Owner"
        value="Mutiagra P.S"
      />

      <InfoRow
        label="Phone"
        value="-"
      />

      <InfoRow
        label="Address"
        value="-"
      />
    </div>
  );
}

function InfoRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div style={row}>
      <span style={labelStyle}>{label}</span>

      <span style={valueStyle}>
        {value}
      </span>
    </div>
  );
}

const card = {
  background: "#1E293B",
  borderRadius: 12,
  padding: 20,
  marginBottom: 20,
};

const title = {
  color: "#F8FAFC",
  marginBottom: 20,
};

const row = {
  display: "flex",
  justifyContent: "space-between",
  padding: "12px 0",
  borderBottom: "1px solid #334155",
};

const labelStyle = {
  color: "#94A3B8",
  fontWeight: 600,
};

const valueStyle = {
  color: "#F8FAFC",
};