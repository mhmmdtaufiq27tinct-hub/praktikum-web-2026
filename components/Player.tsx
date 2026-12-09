"use client";

import { useState } from "react";

type Props = {
  src: string;
  label: string;
  epLabel: string;
  caption?: string;
};

export default function Player({ src, label, epLabel, caption }: Props) {
  const [server, setServer] = useState("Server A");
  const servers = ["Server A", "Server B", "Mirror"];

  return (
    <div className="player">
      <div className="player-head">
        <span>{label}</span>
        <span>
          YORU PLAYER · <b>{epLabel}</b>
        </span>
      </div>
      <div className="player-screen">
        <video
          key={`${src}-${server}`}
          controls
          playsInline
          preload="metadata"
          src={src}
          aria-label={`Pemutar video ${label}`}
        >
          Peramban kamu tidak mendukung pemutar video HTML5.
        </video>
      </div>
      <div className="player-foot">
        <div className="server-row" role="group" aria-label="Pilih server">
          {servers.map((name) => (
            <button
              key={name}
              type="button"
              className="server"
              data-active={server === name}
              onClick={() => setServer(name)}
            >
              {name}
            </button>
          ))}
        </div>
        <span className="mono" style={{ color: "var(--dim)" }}>
          {caption ?? "Video contoh · Big Buck Bunny (domain publik)"}
        </span>
      </div>
    </div>
  );
}
