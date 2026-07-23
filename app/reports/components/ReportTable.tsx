'use client';

import { Transaction } from '@/lib/Supabase/types';
import { formatWarehouseDate } from '@/lib/dateFormat';
import SortHeader from '@/app/components/trail/SortHeader';

export default function ReportTable({
  transactions,
  sortKey,
  setSortKey,
  direction,
  setDirection,
}: {
  transactions: Transaction[];

  sortKey: 'customer' | 'admin' | 'type' | 'time';
  setSortKey: (value: 'customer' | 'admin' | 'type' | 'time') => void;

  direction: 'asc' | 'desc';
  setDirection: (value: 'asc' | 'desc') => void;
}) {
  if (transactions.length === 0) {
    return (
      <div style={card}>
        <h2>transaksi</h2>
        <p>Transaksi tidak ditemukan.</p>
      </div>
    );
  }

  return (
    <div style={card}>
      <h2 style={{ marginBottom: 16 }}>Transaksi</h2>

      <div style={{ overflowX: 'auto' }}>
        <table style={table}>
          <thead>
            <tr>
              <th style={th}>
                <SortHeader
                  title="Waktu"
                  sortKey="time"
                  currentKey={sortKey}
                  direction={direction}
                  onSort={(key) => {
                    if (sortKey === key) {
                      setDirection(direction === 'asc' ? 'desc' : 'asc');
                    } else {
                      setSortKey(key);
                      setDirection('asc');
                    }
                  }}
                />
              </th>

              <th style={th}>
                <SortHeader
                  title="Admin"
                  sortKey="admin"
                  currentKey={sortKey}
                  direction={direction}
                  onSort={(key) => {
                    if (sortKey === key) {
                      setDirection(direction === 'asc' ? 'desc' : 'asc');
                    } else {
                      setSortKey(key);
                      setDirection('asc');
                    }
                  }}
                />
              </th>

              <th style={th}>
                <SortHeader
                  title="pelanggan"
                  sortKey="customer"
                  currentKey={sortKey}
                  direction={direction}
                  onSort={(key) => {
                    if (sortKey === key) {
                      setDirection(direction === 'asc' ? 'desc' : 'asc');
                    } else {
                      setSortKey(key);
                      setDirection('asc');
                    }
                  }}
                />
              </th>

              <th style={th}>Barang</th>

              <th style={th}>
                <SortHeader
                  title="Tipe"
                  sortKey="type"
                  currentKey={sortKey}
                  direction={direction}
                  onSort={(key) => {
                    if (sortKey === key) {
                      setDirection(direction === 'asc' ? 'desc' : 'asc');
                    } else {
                      setSortKey(key);
                      setDirection('asc');
                    }
                  }}
                />
              </th>

              <th style={th}>Jumlah</th>
              <th style={th}>Notes</th>
            </tr>
          </thead>

          <tbody>
            {transactions.map((t) => {
              const totalQty = t.items.reduce(
                (sum, item) => sum + item.quantity,
                0
              );

              return (
                <tr key={t.id}>
                  <td style={td}>{formatWarehouseDate(t.time)}</td>

                  <td style={td}>{t.admin}</td>

                  <td style={td}>{t.customer}</td>

                  <td style={td}>
                    {t.items.map((item) => (
                      <div key={item.productId}>
                        {item.productName} × {item.quantity}
                      </div>
                    ))}
                  </td>

                  <td
                    style={{
                      ...td,
                      color: t.type === 'IN' ? '#22C55E' : '#EF4444',
                      fontWeight: 'bold',
                    }}
                  >
                    {t.type === 'IN' ? 'Stock In' : 'Stock Out'}
                  </td>

                  <td style={td}>{totalQty}</td>

                  <td style={td}>{t.notes || '-'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const card = {
  background: '#1E293B',
  padding: 20,
  borderRadius: 12,
};

const table = {
  width: '100%',
  borderCollapse: 'collapse' as const,
  tableLayout: 'auto' as const,
};

const th = {
  padding: 12,
  textAlign: 'left' as const,
  borderBottom: '1px solid #334155',
  borderRight: '1px solid #334155',
  color: '#E2E8F0',
};

const td = {
  padding: 12,
  borderBottom: '1px solid #334155',
  borderRight: '1px solid #334155',
  verticalAlign: 'top' as const,
  color: '#CBD5E1',
};
