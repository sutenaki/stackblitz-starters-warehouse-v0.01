'use client';

import SortDropdown from "@/app/components/trail/SortDropdown";
import { SortOption } from "@/app/components/trail/SortOption";
import { TransactionSortKey } from "@/app/components/trail/SortTransaction";

export default function TransactionToolbar({
  onAdd,
  search,
  setSearch,
  type,
  setType,
  date,
  setDate,
  sort,
  setSort,
  sortOptions,
}: {
  onAdd: () => void;

  search: string;
  setSearch: (value: string) => void;

  type: string;
  setType: (value: string) => void;

  date: string;
  setDate: (value: string) => void;

  sort:TransactionSortKey;
  setSort: (value: TransactionSortKey) => void;
  sortOptions: SortOption[];
}) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 12,
        marginBottom: 20,
      }}
    >
      <h2>Transaksi</h2>

      <div
        style={{
          display: 'flex',
          gap: 10,
          flexWrap: 'wrap',
        }}
      >
        {/* Search */}
        <input
          placeholder="Cari Pelanggan, produk..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={input}
        />

        {/* Type */}
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          style={select}
        >
          <option value="all">Semua Tipe</option>
          <option value="IN">Masuk</option>
          <option value="OUT">Keluar</option>
        </select>

        {/* Date */}
        <select
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={select}
        >
          <option value="all">Semua Tanggal</option>
          <option value="today">Hari Ini</option>
          <option value="yesterday">Kemarin</option>
          <option value="week">Minggu Ini</option>
          <option value="month">Bulan Ini</option>
        </select>

        <SortDropdown
        options={sortOptions}
        value={sort}
        onChange={(value) =>
          setSort(value as TransactionSortKey)}/>

        {/* Add */}
        <button onClick={onAdd} style={button}>
          + Transaksi Baru
        </button>
      </div>
    </div>
  );
}

const input = {
  padding: '10px 12px',
  borderRadius: 8,
  border: '1px solid #334155',
  background: '#111827',
  color: 'white',
};

const select = {
  padding: '10px 12px',
  borderRadius: 8,
  border: '1px solid #334155',
  background: '#111827',
  color: 'white',
};

const button = {
  padding: '10px 18px',
  border: 'none',
  borderRadius: 8,
  background: '#2563EB',
  color: 'white',
  cursor: 'pointer',
};
