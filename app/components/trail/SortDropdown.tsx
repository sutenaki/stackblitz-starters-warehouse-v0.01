"use client";

import { SortOption } from "./SortOption";

type Props = {
  label?: string;
  options: SortOption[];
  value: string;
  onChange: (key: string) => void;
};

export default function SortDropdown({
  label = "Sort",
  options,
  value,
  onChange,
}: Props) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{
        padding: "10px 12px",
        borderRadius: 8,
        border: "1px solid #334155",
        background: "#111827",
        color: "white",
      }}
    >
      <option value="">
        {label}
      </option>

      {options.map((option) => (
        <option
          key={option.key}
          value={option.key}
        >
          {option.label}
        </option>
      ))}
    </select>
  );
}