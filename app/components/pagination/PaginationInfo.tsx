"use client";

type PaginationInfoProps = {
  currentPage: number;
  totalItems: number;
  itemsPerPage: number;
};

export default function PaginationInfo({
  currentPage,
  totalItems,
  itemsPerPage,
}: PaginationInfoProps) {
  const start =
    totalItems === 0
      ? 0
      : (currentPage - 1) * itemsPerPage + 1;

  const end = Math.min(
    currentPage * itemsPerPage,
    totalItems
  );

  return (
    <div className="text-sm text-slate-400">
      Showing{" "}
      <span className="font-semibold text-white">
        {start}
      </span>{" "}
      -{" "}
      <span className="font-semibold text-white">
        {end}
      </span>{" "}
      of{" "}
      <span className="font-semibold text-white">
        {totalItems}
      </span>{" "}
      items
    </div>
  );
}