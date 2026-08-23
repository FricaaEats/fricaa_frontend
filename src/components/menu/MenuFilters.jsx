import { Search } from "lucide-react";

// `classifications` is an array of { id, name } objects from Supabase.
// `activeId` is null (= All dishes) or a classification UUID.
export function MenuFilters({ search, onSearch, activeId, onFilter, classifications }) {
  const pills = [
    { id: null, name: "All dishes" },
    ...classifications,
  ];

  return (
    <div className="sticky top-16 z-40 border-b border-black/8 bg-white px-5 py-4 md:px-20">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-3">
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-black/35"
          />
          <input
            type="text"
            placeholder="Search dishes…"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            aria-label="Search dishes"
            className="w-full rounded-lg border border-black/10 bg-neutral-100 py-2.5 pl-9 pr-4 text-sm font-body text-midnight outline-none transition-all duration-150 focus:ring-2 focus:ring-forest/40"
          />
        </div>
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          {pills.map((p) => {
            const active = activeId === p.id;
            return (
              <button
                key={p.id ?? "all"}
                type="button"
                onClick={() => onFilter(p.id)}
                aria-pressed={active}
                className={`pill shrink-0 ${
                  active
                    ? "border-forest bg-forest text-white"
                    : "border-black/12 bg-white text-midnight/65 hover:opacity-90"
                }`}
              >
                {p.name}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
