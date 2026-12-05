
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export default function Toast({ toast, onClose }) {
  if (!toast) return null;

  const isError = toast.type === 'error';

  return (
    <div className={`toast ${isError ? 'error' : 'success'}`}>
      <span className="toast-icon">
        {isError
          ? <AlertCircle size={17} />
          : <CheckCircle2 size={17} />
        }
      </span>

      <span>{toast.message}</span>

      <button onClick={onClose} aria-label="Close notification">
        <X size={15} />
      </button>
    </div>
  );
}
