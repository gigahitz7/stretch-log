import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const ToastContext = createContext(() => {});

/** 화면이 바뀌어도 알림이 남아야 하므로 페이지가 아니라 전역에 둔다. */
export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const showToast = useCallback((message) => setToast({ message }), []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <ToastContext value={showToast}>
      {children}
      <div className="toast-area" role="status">
        {toast && <p className="toast">{toast.message}</p>}
      </div>
    </ToastContext>
  );
}

export const useToast = () => useContext(ToastContext);
