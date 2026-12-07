"use client";

import { useSyncExternalStore } from "react";

const format = () =>
  new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date());

const subscribe = (onChange: () => void) => {
  const id = window.setInterval(onChange, 15_000);
  return () => window.clearInterval(id);
};

/** Current time in New York. Renders a placeholder on the server. */
export default function Clock() {
  const time = useSyncExternalStore(subscribe, format, () => "—:——");
  return <time suppressHydrationWarning>{time}</time>;
}
