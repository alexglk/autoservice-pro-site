import { Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { BookingForm } from '@/components/booking/BookingForm';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const CONTACT_ITEMS = [
  {
    icon: MapPin,
    title: 'Адреса',
    lines: ['м. Київ, вул. Автомобільна, 12Б', '(навпроти WOG)'],
  },
  {
    icon: Phone,
    title: 'Телефон',
    lines: ['+38 (067) 000-00-00'],
    href: 'tel:+380670000000',
    extra: ['Telegram', 'Viber'],
  },
  {
    icon: Mail,
    title: 'Email',
    lines: ['info@autorem.ua'],
    href: 'mailto:info@autorem.ua',
  },
  {
    icon: MessageCircle,
    title: 'Графік роботи',
    lines: ['Пн–Пт: 09:00–19:00', 'Сб: 09:00–16:00', 'Нд: Вихідний'],
  },
];

export function ContactsPage() {
  return (
    <>
      <div className="border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Головна', to: '/' }, { label: 'Контакти' }]} />
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">Контакти</h1>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CONTACT_ITEMS.map((item) => (
            <div key={item.title} className="rounded-xl border border-border bg-card p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <item.icon className="h-6 w-6" />
              </span>
              <h2 className="mt-4 font-bold">{item.title}</h2>
              <div className="mt-2 space-y-1 text-sm text-muted-foreground">
                {item.href ? (
                  <a
                    href={item.href}
                    className="block font-medium text-foreground transition-colors hover:text-primary"
                  >
                    {item.lines[0]}
                  </a>
                ) : (
                  item.lines.map((line) => <p key={line}>{line}</p>)
                )}
                {item.href && item.lines.length > 1 && (
                  <p>{item.lines.slice(1).join(' ')}</p>
                )}
                {item.extra && (
                  <p className="pt-1 text-xs">{item.extra.join(' • ')}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 overflow-hidden rounded-xl border border-border">
          <iframe
            title="Карта розташування сервісу АвтоРемСервіс"
            src="https://www.openstreetmap.org/export/embed.html?bbox=30.40%2C50.38%2C30.68%2C50.52&layer=mapnik&marker=50.4501%2C30.5234"
            className="h-[380px] w-full border-0"
            loading="lazy"
          />
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-5">
          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle className="text-xl">Запис на сервіс</CardTitle>
              <CardDescription className="text-sm leading-relaxed">
                Заповніть форму нижче, і наш адміністратор зв&apos;яжеться з вами протягом 10 хвилин
                для уточнення деталей візиту.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <BookingForm />
            </CardContent>
          </Card>

          <div className="lg:col-span-2">
            <div className="rounded-xl border border-primary/30 bg-primary/5 p-6">
              <Send className="h-8 w-8 text-primary" />
              <h2 className="mt-4 text-lg font-bold">Термінова допомога на дорозі</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Якщо автомобіль не заводиться або ви потрапили в неприємність — телефонуйте прямо
                зараз. Координуємо евакуатор та невідкладний ремонт.
              </p>
              <a
                href="tel:+380670000000"
                className="mt-4 inline-flex items-center gap-2 text-lg font-bold text-primary transition-colors hover:text-primary/80"
              >
                <Phone className="h-5 w-5" />
                +38 (067) 000-00-00
              </a>
              <p className="mt-4 rounded-lg bg-card px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                Ми на зв&apos;язку у робочі години: Пн–Пт 09:00–19:00, Сб 09:00–16:00. Заявки,
                залишені після закриття, обробляємо наступного ранку.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
