import { CheckCircle2, Info, X } from 'lucide-react';
import { useStore } from '../context/useStore';
import './Toast.css';

export default function Toast() {
  const { toast, setToast } = useStore();

  if (!toast) return null;

  return (
    <div className={`toast-banner toast-${toast.type}`} role="status" aria-live="polite">
      <div className="toast-icon">
        {toast.type === 'info' ? <Info size={18} /> : <CheckCircle2 size={18} />}
      </div>
      <span className="toast-message">{toast.message}</span>
      <button
        type="button"
        className="toast-close"
        onClick={() => setToast(null)}
        aria-label="Dismiss notification"
      >
        <X size={16} />
      </button>
    </div>
  );
}
