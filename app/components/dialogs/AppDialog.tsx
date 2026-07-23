"use client";

import DialogButton from "./DialogButton";

type AppDialogProps = {
  open: boolean;

  title: string;
  message: string;

  variant?: "info" | "success" | "warning" | "danger";

  confirmText?: string;
  cancelText?: string;

  showCancel?: boolean;

  onConfirm: () => void;
  onClose: () => void;
};

export default function AppDialog({
  open,
  title,
  message,
  variant = "info",

  confirmText = "OK",
  cancelText = "Cancel",

  showCancel = false,

  onConfirm,
  onClose,
}: AppDialogProps) {
  if (!open) return null;

  const accentColor =
    variant === "success"
      ? "#22C55E"
      : variant === "warning"
      ? "#F59E0B"
      : variant === "danger"
      ? "#EF4444"
      : "#3B82F6";

  return (
    <div style={overlay} onClick={onClose}>
      <div
        style={dialog}
        onClick={(e) => e.stopPropagation()}
      >

        <div
          style={{
            ...accentBar,
            background: accentColor,
          }}
        />

        <h2 style={titleStyle}>
          {title}
        </h2>

        <p style={messageStyle}>
          {message}
        </p>

        <div style={buttons}>
          {showCancel && (
            <DialogButton
              variant="secondary"
              onClick={onClose}
            >
              {cancelText}
            </DialogButton>
          )}

          <DialogButton
            variant={
              variant === "danger"
                ? "danger"
                : "primary"
            }
            onClick={onConfirm}
          >
            {confirmText}
          </DialogButton>
        </div>

      </div>
    </div>
  );
}


const overlay = {
  position: "fixed" as const,
  inset: 0,
  background: "rgba(0,0,0,.65)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 9999,
};


const dialog = {
  width: 420,
  maxWidth: "95%",
  background: "#1E293B",
  borderRadius: 14,
  padding: 24,
  overflow: "hidden",
};


const accentBar = {
  height: 4,
  width: "100%",
  borderRadius: 4,
  marginBottom: 20,
};


const titleStyle = {
  color: "white",
  fontSize: 20,
  fontWeight: 600,
  marginBottom: 10,
};


const messageStyle = {
  color: "#CBD5E1",
  lineHeight: 1.6,
  marginBottom: 24,
};


const buttons = {
  display: "flex",
  justifyContent: "flex-end",
  gap: 12,
};