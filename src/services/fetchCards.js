const CATEGORIES = ["Cursos", "Productos", "Servicios", "Artículos"];

const MOCK_DB = Array.from({ length: 64 }).map((_, i) => {
  const category = CATEGORIES[i % CATEGORIES.length];
  return {
    id: i + 1,
    title: `${category.slice(0, -1)} #${i + 1}`,
    category,
    description: "Descripción breve del contenido.",
    price: Number(((i + 1) * 1.75).toFixed(2)),
    rating: ((i % 5) + 1),
    image: `https://picsum.photos/seed/react-${i + 1}/600/400`,
    updatedAt: Date.now() - i * 86400000,
  };
});

export async function fetchCards({ page, pageSize, query, category, sort }) {
  await new Promise((r) => setTimeout(r, 650 + Math.random() * 500));

  let rows = [...MOCK_DB];

  if (category && category !== "Todos") {
    rows = rows.filter((r) => r.category === category);
  }
  if (query.trim()) {
    const q = query.toLowerCase();
    rows = rows.filter(
      (r) => r.title.toLowerCase().includes(q) || r.description.toLowerCase().includes(q)
    );
  }

  switch (sort) {
    case "precio-asc": rows.sort((a, b) => a.price - b.price); break;
    case "precio-desc": rows.sort((a, b) => b.price - a.price); break;
    case "rating": rows.sort((a, b) => b.rating - a.rating); break;
    default: rows.sort((a, b) => b.updatedAt - a.updatedAt);
  }

  const start = (page - 1) * pageSize;
  const items = rows.slice(start, start + pageSize);
  const hasMore = start + pageSize < rows.length;

  return { items, hasMore, total: rows.length };
}