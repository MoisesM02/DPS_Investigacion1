import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

export default function Filters({ query, setQuery, category, setCategory, sort, setSort, CATEGORIES, onApply }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center mb-6">
      <div className="md:col-span-1">
        <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar por título o descripción..." />
      </div>
      <div className="flex gap-2">
        <Select value={category} onValueChange={(v) => setCategory(v)}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Categoría" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Todos">Todos</SelectItem>
            {CATEGORIES.map((c) => (
              <SelectItem key={c} value={c}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={sort} onValueChange={(v) => setSort(v)}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Ordenar por" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="recientes">Más recientes</SelectItem>
            <SelectItem value="precio-asc">Precio: bajo a alto</SelectItem>
            <SelectItem value="precio-desc">Precio: alto a bajo</SelectItem>
            <SelectItem value="rating">Mejor rating</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="flex md:justify-end gap-2">
        <Button variant="secondary" onClick={() => { setQuery(""); setCategory("Todos"); setSort("recientes"); }}>Limpiar</Button>
        <Button onClick={onApply}>Aplicar</Button>
      </div>
    </div>
  );
}