export type ToastVariant =
| "success"
| "info"
| "warning"
| "danger"

export type ToastProps = {
  open: boolean;
  message: string;
  variant?: ToastVariant;
  duration?: number;
  onClose: () => void;
};