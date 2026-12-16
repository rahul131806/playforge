"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import GameCard from "@/components/GameCard";
import { categories, games } from "@/lib/games";

type SortMode = "featured" | "title" | "newest" | "oldest";

export default function GameLibrary() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState<SortMode>("featured");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matches = games.filter((game) => {
      const matchesText = !q || `${game.title} ${game.genre} ${game.platform} ${game.category}`.toLowerCase().includes(q);
      const matchesCategory = category === "All" || game.category === category;
      return matchesText && matchesCategory;
    });

    return [...matches].sort((a, b) => {
      if (sort === "title") return a.title.localeCompare(b.title);
      if (sort === "newest") return Number(b.year) - Number(a.year) || a.title.localeCompare(b.title);
      if (sort === "oldest") return Number(a.year) - Number(b.year) || a.title.localeCompare(b.title);
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    });
  }, [query, category, sort]);

  const hasFilters = Boolean(query.trim()) || category !== "All" || sort !== "featured";
  const clearFilters = () => {
    setQuery("");
    setCategory("All");
    setSort("featured");
  };

  return (
    <>
      <div className="library-toolbar">
        <label className="search-box">
          <Search size={18} aria-hidden="true" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search games, genres..."
            aria-label="Search games"
          />
          {query && (
            <button className="clear-search" type="button" onClick={() => setQuery("")} aria-label="Clear search">
              <X size={15} />
            </button>
          )}
        </label>
        <label className="platform-select">
          <SlidersHorizontal size={16} aria-hidden="true" />
          <span className="sr-only">Sort games</span>
          <select value={sort} onChange={(event) => setSort(event.target.value as SortMode)} aria-label="Sort games">
            <option value="featured">Featured first</option>
            <option value="title">Title: A to Z</option>
            <option value="newest">Release: newest</option>
            <option value="oldest">Release: oldest</option>
          </select>
        </label>
      </div>

      <div className="category-chips" aria-label="Filter by game category">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            className={category === item ? "active" : ""}
            aria-pressed={category === item}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="library-result-line" aria-live="polite">
        <span>{filtered.length} of {games.length} games</span>
        <span>Availability and prices may vary by region</span>
      </div>

      {filtered.length > 0 ? (
        <div className="game-grid">
          {filtered.map((game) => <GameCard key={game.slug} game={game} />)}
        </div>
      ) : (
        <div className="empty-state">
          <p>No games match those filters.</p>
          <button className="button-ghost" type="button" onClick={clearFilters}>Clear filters</button>
        </div>
      )}
      {filtered.length > 0 && hasFilters && (
        <button className="reset-filters" type="button" onClick={clearFilters}>Reset filters</button>
      )}
    </>
  );
}
