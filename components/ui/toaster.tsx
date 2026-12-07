"use client";

import { Toaster as HotToaster } from "react-hot-toast";

export default function Toaster() {
  return (
    <HotToaster
      position="bottom-center"
      toastOptions={{
        style: {
          background: "var(--ink)",
          color: "var(--paper)",
          borderRadius: "999px",
          padding: "10px 18px",
          fontSize: "14px",
        },
      }}
    />
  );
}
