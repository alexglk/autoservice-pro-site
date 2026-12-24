import { Link } from 'react-router-dom';
import { Clock, MapPin, Phone, Wrench } from 'lucide-react';

const QUICK_LINKS = [
  { to: '/', label: 'Головна' },
  { to: '/services', label: 'Послуги та ціни' },
  { to: '/contacts', label: 'Контакти' },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Wrench className="h-5 w-5" />
              </span>
              <span className="text-lg font-bold">АвтоРемСервіс</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Професійний автосервіс у Києві: комп&apos;ютерна діагностика, технічне обслуговування,
              ремонт ходової частини та обслуговування кліматичних систем із офіційною гарантією.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Навігація
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-foreground/90 transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Контакти
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>м. Київ, вул. Автомобільна, 12Б (навпроти WOG)</span>
              </li>
              <li>
                <a
                  href="tel:+380670000000"
                  className="flex items-center gap-2.5 transition-colors hover:text-primary"
                >
                  <Phone className="h-4 w-4 shrink-0 text-primary" />
                  +38 (067) 000-00-00
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Графік роботи
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-primary" />
                Пн–Пт: 09:00–19:00
              </li>
              <li className="pl-[26px]">Сб: 09:00–16:00</li>
              <li className="pl-[26px] text-muted-foreground">Нд: Вихідний</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6">
          <p className="text-xs leading-relaxed text-muted-foreground">
            Ціни, вказані на сайті, є орієнтовними та не є публічною офертою. Остаточна вартість
            робіт визначається після діагностики та погоджується з клієнтом до початку ремонту.
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            © {new Date().getFullYear()} АвтоРемСервіс. Всі права захищені.
          </p>
        </div>
      </div>
    </footer>
  );
}
