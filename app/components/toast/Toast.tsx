"use client";

import { useEffect } from "react";
import type { ToastProps } from "./types";

export default function Toast({
  open,
  message,
  variant = "success",
  duration = 3000,
  onClose,
}: ToastProps) {
  useEffect(() => {
    if (!open) return;

    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [open, duration, onClose]);

  if (!open) return null;

  const colors = {
    success: "#22C55E",
    info: "#3B82F6",
    warning: "#FACC15",
    danger: "#EF4444",
  };

  const titles = {
    success: "Success",
    info: "Information",
    warning: "Warning",
    danger: "Error",
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 20,
        right: 20,
        width: 340,
        background: "#1E293B",
        border: "1px solid #334155",
        borderRadius: 12,
        overflow: "hidden",
        boxShadow: "0 12px 28px rgba(0,0,0,.35)",
        zIndex: 9999,
        animation: "toastSlide .25s ease",
      }}
    >
      <div
        style={{
          height: 4,
          background: colors[variant],
        }}
      />

      <div
        style={{
          display: "flex",
          gap: 12,
          padding: 16,
          alignItems: "flex-start",
        }}
      >
        <div
          style={{
            color: colors[variant],
            fontSize: 20,
            fontWeight: "bold",
          }}
        >
          ✓
        </div>

        <div style={{ flex: 1 }}>
          <div
            style={{
              color: "#F8FAFC",
              fontWeight: 700,
              marginBottom: 4,
            }}
          >
            {titles[variant]}
          </div>

          <div
            style={{
              color: "#CBD5E1",
              fontSize: 14,
            }}
          >
            {message}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes toastSlide {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}