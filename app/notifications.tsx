"use client";

import { Alert, Snackbar } from "@mui/material";
import { useEffect, useState } from "react";

type Listener = (message: string) => void;

const listeners = new Set<Listener>();

export function notifyError(message: string) {
  listeners.forEach((listener) => listener(message));
}

export default function NotificationProvider() {
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const listener: Listener = (next) => {
      setMessage(next);
      setOpen(true);
    };
    listeners.add(listener);

    return () => {
      listeners.delete(listener);
    };
  }, []);

  return (
    <Snackbar
      anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      autoHideDuration={6000}
      onClose={(_, reason) => {
        if (reason !== "clickaway") {
          setOpen(false);
        }
      }}
      open={open}
    >
      <Alert onClose={() => setOpen(false)} severity="error" variant="filled">
        {message}
      </Alert>
    </Snackbar>
  );
}
