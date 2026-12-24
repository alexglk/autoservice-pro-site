import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { CalendarClock, Menu, Phone, Wrench, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useBookingStore } from '@/store/bookingStore';

const NAV_LINKS = [
  { to: '/', label: 'Головна' },
  { to: '/services', label: 'Послуги' },
  { to: '/contacts', label: 'Контакти' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const openBooking = useBookingStore((s) => s.openBooking);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2.5" aria-label="АвтоРемСервіс — на головну">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Wrench className="h-5 w-5" />
          </span>
          <span className="text-lg font-bold tracking-tight">АвтоРемСервіс</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Основна навігація">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="tel:+380670000000"
            className="flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-primary"
          >
            <Phone className="h-4 w-4 text-primary" />
            +38 (067) 000-00-00
          </a>
          <Button onClick={() => openBooking()}>
            <CalendarClock className="mr-2 h-4 w-4" />
            Записатися онлайн
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Закрити меню' : 'Відкрити меню'}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background px-4 pb-4 pt-2 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Мобільна навігація">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2.5 text-sm font-medium ${
                    isActive ? 'bg-secondary text-primary' : 'text-muted-foreground'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <a
            href="tel:+380670000000"
            className="mt-3 flex items-center gap-2 rounded-md px-3 py-2.5 text-sm font-semibold"
          >
            <Phone className="h-4 w-4 text-primary" />
            +38 (067) 000-00-00
          </a>
          <Button className="mt-2 w-full" onClick={() => openBooking()}>
            <CalendarClock className="mr-2 h-4 w-4" />
            Записатися онлайн
          </Button>
        </div>
      )}
    </header>
  );
}
