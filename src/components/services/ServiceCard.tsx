import { Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useBookingStore } from '@/store/bookingStore';
import type { ServiceWithCategory } from '@/types/database';

interface ServiceCardProps {
  service: ServiceWithCategory;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const openBooking = useBookingStore((s) => s.openBooking);

  return (
    <div className="group flex h-full flex-col rounded-xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
      <div className="flex items-start justify-between gap-3">
        {service.categories ? (
          <Badge variant="secondary" className="font-medium">
            {service.categories.name}
          </Badge>
        ) : (
          <span />
        )}
        {service.is_featured && (
          <Badge className="gap-1 bg-primary/15 text-primary hover:bg-primary/15">
            <Star className="h-3 w-3 fill-current" />
            Топ
          </Badge>
        )}
      </div>

      <h3 className="mt-4 text-lg font-bold leading-snug">{service.title}</h3>
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
        {service.short_description}
      </p>

      <div className="mt-auto flex items-end justify-between gap-3 pt-5">
        <div>
          <p className="text-xs text-muted-foreground">від</p>
          <p className="text-xl font-bold text-primary">
            {Number(service.base_price).toLocaleString('uk-UA')}{' '}
            <span className="text-sm font-semibold">{service.price_suffix}</span>
          </p>
        </div>
        <Button onClick={() => openBooking(service.id)}>Записатися</Button>
      </div>
    </div>
  );
}

export function ServiceCardSkeleton() {
  return (
    <div className="flex h-full flex-col rounded-xl border border-border bg-card p-6">
      <Skeleton className="h-6 w-28" />
      <Skeleton className="mt-4 h-6 w-3/4" />
      <Skeleton className="mt-2 h-4 w-full" />
      <Skeleton className="mt-2 h-4 w-2/3" />
      <div className="mt-auto flex items-end justify-between pt-5">
        <Skeleton className="h-8 w-24" />
        <Skeleton className="h-10 w-28" />
      </div>
    </div>
  );
}
