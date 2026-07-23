"use client";

import { useState } from "react";
import Toast from "@/app/components/toast/Toast";

import CompanyInfo from "./components/CompanyInfo";
import WarehouseSettings from "./components/WarehouseSettings";
import DataManagement from "./components/DataManagement";
import AppDialog from "../components/dialogs/AppDialog";

export default function SettingsPage() {
  const [toastOpen, setToastOpen] = useState(false);
  const [toastTitle, setToastTitle] = useState("");
  const [toastMessage, setToastMessage] = useState("");
  const [toastVariant, setToastVariant] = useState<
    "success" | "info" | "warning" | "danger"
  >("success");
  const [clearDialogOpen, setClearDialogOpen] = useState(false);

  const showToast = (
    title: string,
    message: string,
    variant: "success" | "info" | "warning" | "danger" = "success"
  ) => {
    setToastTitle(title);
    setToastMessage(message);
    setToastVariant(variant);
    setToastOpen(true);
  };

  return (
    <>
      <div style={{ padding: 24 }}>
        <h1 style={{ marginBottom: 24 }}>
          Settings
        </h1>

        <CompanyInfo />

        <WarehouseSettings
          onSaved={() =>
            showToast(
              "Settings Saved",
              "Warehouse settings updated successfully.",
              "success"
            )
          }
        />

        <DataManagement
          onExport={() =>
            showToast(
              "Backup Exported",
              "Backup exported successfully.",
              "success"
            )
          }
          onClear={() => 
        setClearDialogOpen(true)}
        />
      </div>

      <Toast
        open={toastOpen}
        title={toastTitle}
        message={toastMessage}
        variant={toastVariant}
        onClose={() => setToastOpen(false)}
      />

<AppDialog
  open={clearDialogOpen}
  title="Clear All Data"
  message="This will permanently delete all warehouse data. Continue?"
  variant="danger"
  confirmText="Delete"
  cancelText="Cancel"
  showCancel
  onClose={() => setClearDialogOpen(false)}
  onConfirm={() => {
    localStorage.clear();

    setClearDialogOpen(false);

    showToast(
      "Data Deleted",
      "All warehouse data has been deleted.",
      "danger"
    );

    setTimeout(() => {
      location.reload();
    }, 1200);
  }}
/>

    </>
  );
}