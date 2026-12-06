import type { ToastVariant } from '../components/Toast';

export interface PageProps {
  onNotify: (message: string, variant?: ToastVariant) => void;
}
