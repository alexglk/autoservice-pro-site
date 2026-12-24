import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  Award,
  BadgeCheck,
  CalendarClock,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  PackageCheck,
  Search,
  Send,
  Star,
  Timer,
  Users,
  Wrench,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useServices } from '@/hooks/useServices';
import { ServiceCard, ServiceCardSkeleton } from '@/components/services/ServiceCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useBookingStore } from '@/store/bookingStore';

const ADVANTAGES = [
  {
    icon: Timer,
    title: 'Швидкість виконання',
    text: 'Більшість робіт завершуємо в день звернення завдяки чіткому плануванню завантаження постів.',
  },
  {
    icon: ClipboardCheck,
    title: 'Прозорий кошторис',
    text: 'Жодних робіт без вашого підтвердження: спочатку діагностика та погодження вартості, потім ремонт.',
  },
  {
    icon: PackageCheck,
    title: 'Запчастини в наявності',
    text: 'Власний склад оригінальних деталей та якісних аналогів — не чекаєте доставку тижнями.',
  },
  {
    icon: Award,
    title: 'Сертифікована команда',
    text: 'Майстри з досвідом понад 5 років, регулярне навчання та офіційна гарантія 12 місяців на роботи.',
  },
];

const STEPS = [
  {
    icon: CalendarClock,
    title: 'Запис онлайн',
    text: 'Оберіть послугу, зручну дату та час — адміністратор підтвердить візит дзвінком.',
  },
  {
    icon: Search,
    title: 'Діагностика та кошторис',
    text: 'Проводимо діагностику, узгоджуємо перелік робіт та фіксуємо ціну до початку ремонту.',
  },
  {
    icon: Wrench,
    title: 'Виконання робіт',
    text: 'Ремонт на сучасному обладнанні з якісними запчастинами з нашого складу.',
  },
  {
    icon: BadgeCheck,
    title: 'Контроль та видача',
    text: 'Фінальна перевірка якості, звіт про виконані роботи та гарантія до 12 місяців.',
  },
];

const REVIEWS = [
  {
    name: 'Олександр К.',
    car: 'Volkswagen Passat B8',
    text: 'Швидко знайшли причину постійної помилки двигуна, яку не могли визначити на СТО дилера. Діагностика детальна, звіт з скріншотами. Дуже задоволений.',
    rating: 5,
  },
  {
    name: 'Марина Т.',
    car: 'BMW X5',
    text: 'Замовляла повну діагностику ходової перед купівлею авто. Все показали й пояснили, відремонтували за один день. Ціна збіглася з кошторисом до копійки.',
    rating: 5,
  },
  {
    name: 'Дмитро В.',
    car: 'Renault Megane III',
    text: 'Зимова заміна гуми пройшла швидко й без черги, бо записався онлайн. Балансування робили на німецькому стенді — машину більше не веде по дорозі.',
    rating: 5,
  },
  {
    name: 'Ірина С.',
    car: 'Skoda Octavia A7',
    text: 'Заправила кондиціонер перед літом. Виявили мікротріщину, завакуумували й усунули витік. Працює ідеально другий сезон. Дякую за чесний підхід!',
    rating: 5,
  },
];

const TRUST_BADGES = ['Гарантія 12 місяців', 'Сучасні сканери', 'Майстри з досвідом 5+ років'];

export function HomePage() {
  const { data: services, isLoading } = useServices();
  const openBooking = useBookingStore((s) => s.openBooking);
  const [reviewIndex, setReviewIndex] = useState(0);

  const featured = useMemo(() => services?.filter((s) => s.is_featured) ?? [], [services]);

  const { data: leadSubmitted, refetch } = useQuery({
    queryKey: ['lead-magnet-session'],
    queryFn: async () => {
      const stored = sessionStorage.getItem('lead-magnet-submitted');
      return stored === '1';
    },
  });
  const [leadPhone, setLeadPhone] = useState('');
  const [leadSending, setLeadSending] = useState(false);

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const digits = leadPhone.replace(/\D/g, '');
    if (!/^\+380\d{9}$/.test(digits.length >= 12 ? '+380' + digits.slice(-9) : leadPhone)) {
      return;
    }
    setLeadSending(true);
    const { error } = await supabase.from('appointments').insert({
      client_name: 'Лід-магніт (знижка 10%)',
      client_phone: leadPhone,
      preferred_date: new Date().toISOString().slice(0, 10),
      preferred_time: '09:00',
      comment: "Прохання надати 10% знижки на першу комп'ютерну діагностику",
    });
    setLeadSending(false);
    if (!error) {
      sessionStorage.setItem('lead-magnet-submitted', '1');
      setLeadPhone('');
      refetch();
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt=""
            className="h-full w-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/70" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              <Wrench className="h-4 w-4" />
              Автосервіс у Києві
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Професійний автосервіс та комп&apos;ютерна діагностика
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Швидке визначення несправностей, сучасне обладнання та офіційна гарантія на всі види
              робіт.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" onClick={() => openBooking()}>
                <CalendarClock className="mr-2 h-5 w-5" />
                Записатися на діагностику
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="/services">Переглянути ціни</a>
              </Button>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
              {TRUST_BADGES.map((badge) => (
                <li key={badge} className="flex items-center gap-2 text-sm font-medium">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  {badge}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ADVANTAGES.map((adv) => (
            <div
              key={adv.title}
              className="rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <adv.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-base font-bold">{adv.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{adv.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured services */}
      <section className="bg-secondary/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">Популярні послуги</h2>
              <p className="mt-2 text-muted-foreground">
                Найчастіші запити наших клієнтів із прозорими цінами.
              </p>
            </div>
            <Button variant="outline" asChild>
              <a href="/services">Усі послуги та ціни</a>
            </Button>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {isLoading
              ? Array.from({ length: 3 }).map((_, i) => <ServiceCardSkeleton key={i} />)
              : featured.slice(0, 3).map((service) => (
                  <ServiceCard key={service.id} service={service} />
                ))}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold sm:text-3xl">Як ми працюємо</h2>
          <p className="mt-2 text-muted-foreground">
            Чотири прозорі кроки від запису до видачі автомобіля.
          </p>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <div key={step.title} className="relative">
              <span className="absolute -top-3 left-0 text-5xl font-black text-primary/15">
                {i + 1}
              </span>
              <span className="relative flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <step.icon className="h-6 w-6" />
              </span>
              <h3 className="relative mt-4 font-bold">{step.title}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-secondary/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">Відгуки клієнтів</h2>
              <p className="mt-2 text-muted-foreground">Реальний досвід власників автомобілів.</p>
            </div>
            <div className="hidden gap-2 sm:flex">
              <Button
                variant="outline"
                size="icon"
                aria-label="Попередній відгук"
                onClick={() =>
                  setReviewIndex((i) => (i - 1 + REVIEWS.length) % REVIEWS.length)
                }
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                aria-label="Наступний відгук"
                onClick={() => setReviewIndex((i) => (i + 1) % REVIEWS.length)}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {REVIEWS.map((review, i) => (
              <figure
                key={review.name}
                className={`flex h-full flex-col rounded-xl border border-border bg-card p-6 transition-opacity duration-500 ${
                  i === reviewIndex ? 'opacity-100' : 'opacity-60 sm:opacity-100'
                }`}
              >
                <div className="flex gap-0.5" aria-label={`Оцінка ${review.rating} з 5`}>
                  {Array.from({ length: review.rating }).map((_, s) => (
                    <Star key={s} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  «{review.text}»
                </blockquote>
                <figcaption className="mt-4 flex items-center gap-3 border-t border-border pt-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/15 text-sm font-bold text-primary">
                    {review.name.charAt(0)}
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{review.name}</p>
                    <p className="text-xs text-muted-foreground">{review.car}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Lead magnet */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/15 via-card to-card p-8 sm:p-12">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Отримайте 10% знижки на першу комп&apos;ютерну діагностику
            </h2>
            <p className="mt-3 text-muted-foreground">
              Залиште номер телефону — ми надішлемо промокод та нагадаємо про графік роботи.
            </p>
            {leadSubmitted ? (
              <p className="mt-6 flex items-center gap-2 rounded-lg bg-primary/15 px-4 py-3 font-medium text-primary">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                Дякуємо! Промокод на знижку ми надішлемо у SMS протягом години.
              </p>
            ) : (
              <form onSubmit={handleLeadSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Input
                  type="tel"
                  inputMode="tel"
                  value={leadPhone}
                  onChange={(e) => setLeadPhone(e.target.value)}
                  placeholder="+38 (0XX) XXX-XX-XX"
                  className="sm:max-w-xs"
                  aria-label="Номер телефону для отримання знижки"
                  required
                />
                <Button type="submit" disabled={leadSending}>
                  <Send className="mr-2 h-4 w-4" />
                  {leadSending ? 'Відправка...' : 'Отримати знижку'}
                </Button>
              </form>
            )}
          </div>
          <Users className="pointer-events-none absolute -bottom-8 -right-8 h-48 w-48 text-primary/10" />
        </div>
      </section>
    </>
  );
}
