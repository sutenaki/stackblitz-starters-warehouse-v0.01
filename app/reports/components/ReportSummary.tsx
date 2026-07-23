"use client";

import type { Transaction } from "@/lib/Supabase/types"


export default function ReportSummary({
  transactions,
}: {
  transactions: Transaction[];
}) {

  const totalIn = transactions
    .filter((t)=>t.type==="IN")
    .reduce(
      (sum,t)=>
        sum +
        t.items.reduce(
          (s: any,item: { quantity: any; })=>s+item.quantity,
          0
        ),
      0
    );


  const totalOut = transactions
    .filter((t)=>t.type==="OUT")
    .reduce(
      (sum,t)=>
        sum +
        t.items.reduce(
          (s: any,item: { quantity: any; })=>s+item.quantity,
          0
        ),
      0
    );


  return (
    <div style={grid}>

      <Card
        title="Jumlah Stok Masuk"
        value={totalIn}
        color="#22C55E"
      />

      <Card
        title="Jumlah Stok keluar"
        value={totalOut}
        color="#EF4444"
      />

      <Card
        title="Transaaksi"
        value={transactions.length}
        color="#3B82F6"
      />

    </div>
  );
}


function Card({
  title,
  value,
  color,
}:{
  title:string;
  value:number;
  color:string;
}){

return(
<div
style={{
...card,
borderLeft:`6px solid ${color}`
}}
>
<h3>{title}</h3>
<h1>{value}</h1>
</div>
);

}


const grid = {
display:"grid",
gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",
gap:20,
marginBottom:24,
};


const card={
background:"#1E293B",
padding:20,
borderRadius:12,
};