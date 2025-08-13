"use client"
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "../components/ui/button";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import Filters from "../components/Filters";
import CardItem from "../components/CardItem";
import CardSkeleton from "../components/CardSkeleton";
import { fetchCards } from "../services/fetchCards";

const CATEGORIES = ["Cursos", "Productos", "Servicios", "Artículos"];

export default function App() {
  const PAGE_SIZE = 12;
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todos");
  const [sort, setSort] = useState("recientes");
  const [page, setPage] = useState(1);
  const [items, setItems] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const filtersKey = useMemo(() => `${query}|${category}|${sort}`, [query, category, sort]);

  useEffect(() => {
    setItems([]);
    setPage(1);
    setHasMore(true);
  }, [filtersKey]);

  useEffect(() => {
    let cancelled = false;
    async function run() {
      if (!hasMore && page !== 1) return;
      setLoading(true);
      setError(null);
      try {
        const { items: rows, hasMore: more } = await fetchCards({ page, pageSize: PAGE_SIZE, query, category, sort });
        if (!cancelled) {
          setItems((prev) => (page === 1 ? rows : [...prev, ...rows]));
          setHasMore(more);
        }
      } catch (e) {
        if (!cancelled) setError(e.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    run();
    return () => { cancelled = true; };
  }, [page, filtersKey]);

  const sentinelRef = useRef(null);
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading && !error) {
          setPage((p) => p + 1);
        }
      },
      { rootMargin: "1200px 0px 1200px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [hasMore, loading, error]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Galería de tarjetas</h1>
          <p className="text-muted-foreground mt-1">Carga asíncrona, grid responsivo, búsqueda y filtros.</p>
        </motion.div>

        <Filters query={query} setQuery={setQuery} category={category} setCategory={setCategory} sort={sort} setSort={setSort} CATEGORIES={CATEGORIES} onApply={() => setPage(1)} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {items.map((item) => <CardItem key={item.id} item={item} />)}
          {loading && items.length === 0 && Array.from({ length: 8 }).map((_, i) => <CardSkeleton key={`sk-${i}`} />)}
        </div>

        {!loading && items.length === 0 && !error && <div className="text-center py-16 text-muted-foreground">No se encontraron resultados.</div>}

        {error && <div className="flex items-center justify-between gap-3 bg-destructive/10 border border-destructive/20 text-destructive px-4 py-3 rounded-xl mt-6"><span>{error}</span><Button variant="destructive" onClick={() => setPage((p) => p)}>Reintentar</Button></div>}

        <div className="flex items-center justify-center mt-8">
          {hasMore && !loading && <Button onClick={() => setPage((p) => p + 1)} className="min-w-[200px]">Cargar más</Button>}
          {loading && items.length > 0 && <div className="flex items-center gap-2 text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" /> Cargando…</div>}
        </div>

        <div ref={sentinelRef} className="h-4" />

        <div className="mt-10 text-xs text-muted-foreground text-center">Mostrando <span className="font-medium">{items.length}</span> elementos{hasMore ? "…" : "."}</div>
      </div>
    </div>
  );
}