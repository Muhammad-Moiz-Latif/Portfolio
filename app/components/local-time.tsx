"use client";

import { useSyncExternalStore } from "react";

const format = () =>
    new Intl.DateTimeFormat("en-US", {
        hour: "numeric",
        minute: "2-digit",
        timeZone: "Asia/Karachi",
    }).format(new Date());

const subscribe = (notify: () => void) => {
    const id = window.setInterval(notify, 30_000);
    return () => window.clearInterval(id);
};

/** Live local time in Islamabad. Empty on the server and during hydration. */
export default function LocalTime() {
    const time = useSyncExternalStore(subscribe, format, () => "");

    return (
        <span className="inline-flex items-center gap-2 text-sm text-paper/70">
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
            Islamabad{time ? ` · ${time}` : ""}
        </span>
    );
}
