"use client";
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import GameCard from "@/components/GameCard";
import { categories, games } from "@/lib/games";

export default function GameLibrary(){
  const [query,setQuery]=useState("");
  const [category,setCategory]=useState("All");
  const [platform,setPlatform]=useState("All platforms");
  const filtered=useMemo(()=>games.filter(g=>{
    const q=query.trim().toLowerCase();
    const matchesText=!q || `${g.title} ${g.genre} ${g.platform} ${g.category}`.toLowerCase().includes(q);
    const matchesCategory=category==='All' || g.category===category;
    const matchesPlatform=platform==='All platforms' || g.platform===platform;
    return matchesText && matchesCategory && matchesPlatform;
  }),[query,category,platform]);
  return <>
    <div className="library-toolbar">
      <label className="search-box"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search games, genres..." aria-label="Search games"/><kbd>⌕</kbd></label>
      <label className="platform-select"><SlidersHorizontal size={16}/><select value={platform} onChange={e=>setPlatform(e.target.value)} aria-label="Filter platform"><option>All platforms</option><option>PC</option><option>Mobile</option></select></label>
    </div>
    <div className="category-chips" aria-label="Game categories">{categories.map(c=><button key={c} onClick={()=>setCategory(c)} className={category===c?'active':''}>{c}</button>)}</div>
    <div className="library-result-line"><span>{filtered.length} games found</span><span>Game availability and prices may vary by region</span></div>
    {filtered.length ? <div className="game-grid">{filtered.map(game=><GameCard key={game.slug} game={game}/>)}</div> : <div className="empty-state">No games found. Try another title or category.</div>}
  </>;
}
