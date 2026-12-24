import { useMemo, useState, useEffect } from 'react';
import { Wrench } from 'lucide-react';
import { useServices, useCategories } from '@/hooks/useServices';
import { ServiceCard, ServiceCardSkeleton } from '@/components/services/ServiceCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useBookingStore } from '@/store/bookingStore';

function useDebounced<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

export function ServicesPage() {
  const { data: services, isLoading } = useServices();
  const { data: categories } = useCategories();
  const openBooking = useBookingStore((s) => s.openBooking);

  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchInput, setSearchInput] = useState('');
  const search = useDebounced(searchInput);

  const filtered = useMemo(() => {
    if (!services) return [];
    const q = search.trim().toLowerCase();
    return services.filter((s) => {
      const matchesCategory = activeCategory === 'all' || s.categories?.slug === activeCategory;
      const matchesSearch =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.short_description.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [services, activeCategory, search]);

  return (
    <>
      <div className="border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold sm:text-4xl">Послуги та ціни</h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Прозорі ціни на всі види робіт. Остаточна вартість погоджується з вами до початку ремонту.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Фільтр за категоріями">
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                activeCategory === 'all'
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground'
              }`}
            >
              Всі послуги
            </button>
            {categories?.map((c) => (
              <button
                key={c.slug}
                type="button"
                role="tab"
                aria-selected={activeCategory === c.slug}
                onClick={() => setActiveCategory(c.slug)}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  activeCategory === c.slug
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground'
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>

          <Input
            type="search"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Пошук послуги..."
            className="w-full lg:w-72"
            aria-label="Пошук послуг"
          />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {isLoading
            ? Array.from({ length: 6 }).map((_, i) => <ServiceCardSkeleton key={i} />)
            : filtered.map((service) => <ServiceCard key={service.id} service={service} />)}
        </div>

        {!isLoading && filtered.length === 0 && (
          <div className="flex flex-col items-center rounded-xl border border-dashed border-border py-16 text-center">
            <Wrench className="h-10 w-10 text-muted-foreground/50" />
            <p className="mt-4 font-medium">Послуг за вашим запитом не знайдено</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Спробуйте змінити пошуковий запит або оберіть іншу категорію.
            </p>
            <Button
              variant="outline"
              className="mt-6"
              onClick={() => {
                setSearchInput('');
                setActiveCategory('all');
              }}
            >
              Скинути фільтри
            </Button>
          </div>
        )}

        <div className="mt-12 flex flex-col items-start gap-4 rounded-xl border border-primary/30 bg-primary/5 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold">Не впевнені, яка послуга потрібна?</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Опишіть симптом майстру — ми діагностуємо проблему та запропонуємо рішення.
            </p>
          </div>
          <Button size="lg" onClick={() => openBooking()}>
            Опишіть симптом майстру
          </Button>
        </div>
      </div>
    </>
  );
}
