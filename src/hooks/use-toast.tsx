import * as React from "react";
import { Alert, Snackbar } from "@mui/material";

export type ToastSeverity = "success" | "error" | "info" | "warning";

export interface ToastProps {
  message: string;
  severity?: ToastSeverity;
  duration?: number;
  action?: React.ReactNode;
}

interface ToastState {
  open: boolean;
  message: string;
  severity: ToastSeverity;
  duration: number;
  action?: React.ReactNode;
}

const initialState: ToastState = {
  open: false,
  message: "",
  severity: "info",
  duration: 3000,
};

// Create a singleton instance for global usage
const toastContext = React.createContext<ReturnType<typeof useToast> | null>(
  null
);

export function useToast() {
  const [state, setState] = React.useState<ToastState>(initialState);

  const showToast = React.useCallback(
    ({ message, severity = "info", duration = 3000, action }: ToastProps) => {
      setState({
        open: true,
        message,
        severity,
        duration,
        action,
      });
    },
    []
  );

  const hideToast = React.useCallback(() => {
    setState((prev) => ({ ...prev, open: false }));
  }, []);

  const ToastComponent = React.useCallback(() => {
    return (
      <Snackbar
        open={state.open}
        autoHideDuration={state.duration}
        onClose={hideToast}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={hideToast}
          severity={state.severity}
          sx={{ width: "100%" }}
          action={state.action}
        >
          {state.message}
        </Alert>
      </Snackbar>
    );
  }, [state, hideToast]);

  return {
    showToast,
    hideToast,
    ToastComponent,
  };
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const toast = useToast();
  return (
    <toastContext.Provider value={toast}>
      {children}
      <toast.ToastComponent />
    </toastContext.Provider>
  );
}

/**
 * Hook to access the global toast functionality.
 * Must be used within a ToastProvider.
 *
 * @example
 * ```tsx
 * function MyComponent() {
 *   const { showToast } = useGlobalToast();
 *
 *   const handleClick = () => {
 *     showToast({
 *       message: "Operation successful!",
 *       severity: "success"
 *     });
 *   };
 *
 *   return <button onClick={handleClick}>Show Toast</button>;
 * }
 * ```
 */
export function useGlobalToast() {
  const context = React.useContext(toastContext);
  if (!context) {
    throw new Error("useGlobalToast must be used within a ToastProvider");
  }
  return context;
}
