"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

type Option = { value: string; label: string };

type Props = {
  genres: string[];
  years: number[];
  statusOptions: Option[];
  showKind?: boolean;
  showSort?: boolean;
};

const kindOptions: Option[] = [
  { value: "anime", label: "Anime" },
  { value: "game", label: "Game" },
  { value: "lightnovel", label: "Light novel" },
];

const sortOptions: Option[] = [
  { value: "terbaru", label: "Terbaru" },
  { value: "rating", label: "Rating tertinggi" },
  { value: "judul", label: "A–Z" },
];

export default function Filters({
  genres,
  years,
  statusOptions,
  showKind = false,
  showSort = true,
}: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [term, setTerm] = useState(params.get("q") ?? "");

  const paramsString = params.toString();
  const [prevParams, setPrevParams] = useState(paramsString);

  if (prevParams !== paramsString) {
    setPrevParams(paramsString);
    setTerm(params.get("q") ?? "");
  }

  const commit = (updates: Record<string, string | undefined>) => {
    const next = new URLSearchParams(paramsString);
    for (const [key, value] of Object.entries(updates)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    const query = next.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  const hasFilters = Array.from(params.keys()).some((key) => key !== "tipe");

  return (
    <form
      className="filters"
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        commit({ q: term.trim() || undefined });
      }}
    >
      <div className="field field-search">
        <span aria-hidden="true">⌕</span>
        <label className="sr-only" htmlFor="filter-q">
          Kata kunci
        </label>
        <input
          id="filter-q"
          value={term}
          onChange={(event) => setTerm(event.target.value)}
          placeholder="Cari di katalog…"
        />
      </div>

      {showKind && (
        <div className="field">
          <label htmlFor="filter-tipe">Tipe</label>
          <select
            id="filter-tipe"
            value={params.get("tipe") ?? ""}
            onChange={(event) => commit({ tipe: event.target.value || undefined })}
          >
            <option value="">Semua</option>
            {kindOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="field">
        <label htmlFor="filter-genre">Genre</label>
        <select
          id="filter-genre"
          value={params.get("genre") ?? ""}
          onChange={(event) => commit({ genre: event.target.value || undefined })}
        >
          <option value="">Semua</option>
          {genres.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="filter-status">Status</label>
        <select
          id="filter-status"
          value={params.get("status") ?? ""}
          onChange={(event) => commit({ status: event.target.value || undefined })}
        >
          <option value="">Semua</option>
          {statusOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="filter-tahun">Tahun</label>
        <select
          id="filter-tahun"
          value={params.get("tahun") ?? ""}
          onChange={(event) => commit({ tahun: event.target.value || undefined })}
        >
          <option value="">Semua</option>
          {years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>

      {showSort && (
        <div className="field">
          <label htmlFor="filter-urut">Urut</label>
          <select
            id="filter-urut"
            value={params.get("urut") ?? "terbaru"}
            onChange={(event) =>
              commit({
                urut: event.target.value === "terbaru" ? undefined : event.target.value,
              })
            }
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      )}

      <button
        type="submit"
        className="btn btn-primary btn-sm"
        style={{ height: 40, borderRadius: 9 }}
      >
        Terapkan
      </button>

      {hasFilters && (
        <button
          type="button"
          className="filter-reset"
          onClick={() => router.push(pathname, { scroll: false })}
        >
          Reset
        </button>
      )}
    </form>
  );
}
