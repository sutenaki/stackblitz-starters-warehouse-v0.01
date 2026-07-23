"use client";

import { useEffect, useState } from "react";
import ProductPicker from "./ProductPicker";
import QuantityDialog from "./QuantityDialog";
import SelectedProductCard from "./SelectedProductCard";
import AppDialog from "@/app/components/dialogs/AppDialog";

type SelectedProduct = {
  productId: number;
  productName: string;
  quantity: number;
};

export default function TransactionForm({
  open,
  onClose,
  onSave,
  editingInvoice,
}:{
  open:boolean;
  onClose:()=>void;
  onSave:(data:any)=>void;
  editingInvoice?: any;
}){

  const [customer,setCustomer]=useState("");
  const [admin,setAdmin]=useState("");
  const [type,setType]=useState<"IN"|"OUT">("OUT");
  const [notes,setNotes]=useState("");

  const [products,setProducts]=useState<SelectedProduct[]>([]);
  const [pickerOpen,setPickerOpen]=useState(false);
  const [qtyOpen,setQtyOpen]=useState(false);
  const [activeProduct,setActiveProduct]=useState<Product|null>(null);

  const [alertOpen, setAlertOpen] = useState(false);
  const [alertTitle, setAlertTitle] = useState("");
  const [alertMessage, setAlertMessage] = useState("");
  const [alertVariant, setAlertVariant] = useState<"info" | "success" | "warning" | "danger">("warning");
  const [confirmOpen, setConfirmOpen] = useState(false);
  
  const showAlert = (
    title:string,
    message:string,
    variant:
      | "info"
      | "success"
      | "warning"
      | "danger" = "warning"
  ) => {
    setAlertTitle(title);
    setAlertMessage(message);
    setAlertVariant(variant);
    setAlertOpen(true);
  };

  const handleSave = () => {
    onSave({
      customer,
      admin,
      type,
      notes,
      items: products,
    });

    setConfirmOpen(false);
  }

  useEffect(()=>{
    if(!open) return;
  
    if(editingInvoice){
      setCustomer(editingInvoice.customer ?? "");
      setAdmin(editingInvoice.admin ?? "");
      setType(editingInvoice.type ?? "OUT");
      setNotes(editingInvoice.notes ?? "");
  
      setProducts(
        editingInvoice.items.map((item:any)=>({
          productId:item.productId,
          productName:item.productName,
          quantity:item.quantity
        }))
      );
  
    } else {
  
      setCustomer("");
      setAdmin("");
      setType("OUT");
      setNotes("");
      setProducts([]);
  
    }
  
    setPickerOpen(false);
    setQtyOpen(false);
    setActiveProduct(null);
  
  },[open,editingInvoice]);

  if(!open) return null;

  return (
    <div style={overlay} onClick={onClose}>
      <div style={dialog} onClick={(e)=>e.stopPropagation()}>
        <h2>
          {editingInvoice ? "Edit Transaksi" : "Transaksi Baru" }
        </h2>

        <div style={field}>
          <label>Pelanggan</label>
          <input style={input} value={customer} onChange={e=>setCustomer(e.target.value)} />
        </div>

        <div style={field}>
          <label>Admin</label>
          <input style={input} value={admin} onChange={e=>setAdmin(e.target.value)} />
        </div>

        <div style={field}>
          <label>Tipe Transaksi</label>
          <select style={input} value={type} onChange={e=>setType(e.target.value as "IN"|"OUT")}>
            <option value="OUT">Stock Out</option>
            <option value="IN">Stock In</option>
          </select>
        </div>

        <div style={field}>
          <label>Produk ({products.length})</label>

          {products.map((p,i)=>(
            <SelectedProductCard
              key={i}
              productName={p.productName}
              quantity={p.quantity}
              onRemove={()=>setProducts(products.filter((_,x)=>x!==i))}
            />
          ))}

          <button style={saveButton} onClick={()=>setPickerOpen(true)}>
            + Tambha produk
          </button>
        </div>

        <div style={field}>
          <label>Notes</label>
          <textarea rows={4} style={textarea} value={notes} onChange={e=>setNotes(e.target.value)}/>
        </div>

        <div style={buttons}>
          <button style={cancelButton} onClick={onClose}>batal</button>
          <button
  style={saveButton}
  onClick={() => {

    if (!customer.trim()) {
      showAlert(
        "Pelanggan Belum Diisi.",
        "Nama pelanggan wajib diisi.");
      return;
    }

    if (!admin.trim()) {
      showAlert(
        "Admin Belum Diisi.",
        "Nama admin wajib diisi.");
      return;
    }

    if (products.length === 0) {
      showAlert(
        "Tidak Ada Produk.",
        "Tambahkan minimal satu produk");
      return;
    }

    if (
      products.some((item) => item.quantity <= 0)
    ) {
      showAlert(
        "Jumlah tidak valid.",
        "Jumlah produk harus lebih dari satu");
      return;
    }

setConfirmOpen(true);

  }}
>
  Simpan
</button>
        </div>

        <ProductPicker
          open={pickerOpen}
          onClose={()=>setPickerOpen(false)}
          onSelect={(product)=>{
            setActiveProduct(product);
            setPickerOpen(false);
            setQtyOpen(true);

            setAlertOpen(false);
            setConfirmOpen(false);
          }}
        />

        <QuantityDialog
          open={qtyOpen}
          product={activeProduct}
          transactionType={type}
          selectedProducts={products}
          onClose={()=>setQtyOpen(false)}
          onAdd={(quantity)=>{
            if(!activeProduct) return;
            setProducts((previous) => {
              const existing = previous.find(
                (item) => item.productId === activeProduct.id
              );
            
              if (existing) {
                return previous.map((item) =>
                  item.productId === activeProduct.id
                    ? {
                        ...item,
                        quantity: item.quantity + quantity,
                      }
                    : item
                );
              }
            
              return [
                ...previous,
                {
                  productId: activeProduct.id,
                  productName: activeProduct.name,
                  quantity,
                },
              ];
            });
            setQtyOpen(false);
            setActiveProduct(null);
          }}
        />

      </div>

      <AppDialog
      open={alertOpen}
      title={alertTitle}
      message={alertMessage}
      variant={alertVariant}
      confirmText="OK"
      onConfirm={() => setAlertOpen(false)}
      onClose={() => setAlertOpen(false)}
      />

      <AppDialog
       open={confirmOpen}
       title="Simpan Transaksi"
       message="Apakah adna yakin ingin menyimpan transaksi ini?"
       variant="info"
       confirmText="Simpan"
       cancelText="Batal"
       showCancel
       onConfirm={handleSave}
       onClose={() => setConfirmOpen(false)}
       />


    </div>
  );
}

const overlay={position:"fixed",inset:0,background:"rgba(0,0,0,.6)",display:"flex",justifyContent:"center",alignItems:"center",zIndex:999} as const;
const dialog={width:550,maxWidth:"95%",maxHeight:"90vh",overflowY:"auto",background:"#1E293B",borderRadius:12,padding:24} as const;
const field={display:"flex",flexDirection:"column",gap:8,marginBottom:18} as const;
const input={padding:10,borderRadius:8,border:"1px solid #334155",background:"#111827",color:"white"} as const;
const textarea={...input,resize:"vertical"} as const;
const buttons={display:"flex",justifyContent:"flex-end",gap:12,marginTop:24} as const;
const cancelButton={padding:"10px 18px",border:"none",borderRadius:8,background:"#475569",color:"white",cursor:"pointer"} as const;
const saveButton={padding:"10px 18px",border:"none",borderRadius:8,background:"#2563EB",color:"white",cursor:"pointer"} as const;