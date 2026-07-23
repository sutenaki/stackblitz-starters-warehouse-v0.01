"use client";

type Props<T extends string> = {
  title: string;
  sortKey: T;
  currentKey: T;
  direction: "asc" | "desc";
  onSort: (key: T) => void;
};

export default function SortHeader<T extends string>({
  title,
  sortKey,
  currentKey,
  direction,
  onSort,
}: Props<T>) {
  return (
    <button
      onClick={() => onSort(sortKey)}
      style={{
        background: "transparent",
        border: "none",
        color: "white",
        cursor: "pointer",
        fontWeight: 600,
        display: "flex",
        alignItems: "center",
        gap: 6,
      }}
    >
      {title}

      {currentKey === sortKey && (
        <span>{direction === "asc" ? "▲" : "▼"}</span>
      )}
    </button>
  );
}