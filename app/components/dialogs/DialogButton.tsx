"use client";

type DialogButtonProps = {
  children: React.ReactNode;

  variant?: "primary" | "secondary" | "danger";

  onClick: () => void;
};

export default function DialogButton({
  children,
  variant = "primary",
  onClick,
}: DialogButtonProps) {
  const background =
    variant === "danger"
      ? "#EF4444"
      : variant === "secondary"
      ? "#334155"
      : "#3B82F6";

  return (
    <button
      onClick={onClick}
      style={{
        ...buttonStyle,
        background,
      }}
    >
      {children}
    </button>
  );
}

const buttonStyle = {
  border: "none",
  borderRadius: 8,
  padding: "10px 18px",
  color: "white",
  fontSize: 14,
  fontWeight: 500,
  cursor: "pointer",
};