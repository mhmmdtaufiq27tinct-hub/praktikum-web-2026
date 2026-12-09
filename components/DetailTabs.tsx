"use client";

import { useEffect, useState } from "react";

type Props = {
  streamLabel: string;
  streamCount: number;
  downloadCount: number;
  stream: React.ReactNode;
  download: React.ReactNode;
};

export default function DetailTabs({
  streamLabel,
  streamCount,
  downloadCount,
  stream,
  download,
}: Props) {
  const [tab, setTab] = useState<"stream" | "download">("stream");

  useEffect(() => {
    const apply = () => {
      if (window.location.hash === "#unduh") setTab("download");
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  return (
    <div id="unduh">
      <div className="tab-bar" role="tablist" aria-label="Pilih konten">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "stream"}
          className="tab"
          data-active={tab === "stream"}
          onClick={() => setTab("stream")}
        >
          {streamLabel}
          <span className="count">{streamCount}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "download"}
          className="tab"
          data-active={tab === "download"}
          onClick={() => setTab("download")}
        >
          Unduhan
          <span className="count">{downloadCount}</span>
        </button>
      </div>

      {tab === "stream" ? (
        <div role="tabpanel">{stream}</div>
      ) : (
        <div role="tabpanel">{download}</div>
      )}
    </div>
  );
}
