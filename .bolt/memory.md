# Project memory

## Product intent & audience

- «АвтоРемСервіс» — Ukrainian-language car service site (Kyiv) with public service catalog, pricing, booking, and contacts.
- Audience: Ukrainian car owners; leads captured via appointment form (name, phone, car model, preferred date/time, comment) into Supabase.
- Core pages: `/` (home), `/services` (catalog + pricing), `/contacts` (contacts, map, booking form).

## Brand personality & voice

- Professional, trustworthy automotive tone; all UI copy in Ukrainian.
- Emphasis on trust: warranty (12 months), modern equipment, experienced mechanics, transparent estimates, fast callback promise ("протягом 10 хвилин").
- Admin-displayed phone is used as both emergency line and Telegram/Viber contacts; email `info@autorem.ua`.

## Visual design & UX direction

- Dark slate/zinc base with amber/orange accent (#F59E0B); Inter font; premium automotive feel.
- Tailwind + shadcn/ui + lucide-react icons; React Router; Supabase for data.
- Global booking modal (shadcn Dialog) triggered from all "Записатися" CTAs; supports `?service=id` preselection/highlight.
- Booking form: name ≥2 chars, Ukrainian phone mask `+38 (0XX) XXX-XX-XX` (regex `^(\+?380)[0-9]{9}$`), date picker blocking past dates and Sundays, time slots 09:00–18:30 at 30-min intervals.
- Booking states: idle → submitting (spinner, "Відправка запису...") → success (checkmark + "Заявку прийнято!...") → error (inline errors + Sonner toast).
- Services page: category filter pills (Всі/Діагностика/ТО/Ходова/Клімат), 300ms debounced live search, `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`, skeleton loaders, empty state with reset.
- Service cards: category + featured badges, "від [price] [suffix]" pricing, 2-line clamped description, primary "Записатися" button.
- Home sections: hero (real photo, trust badges), 4 advantages, featured services (live Supabase, skeletons), 4-step workflow, reviews slider with car tags, 10%-discount lead-capture form.
- Contacts: contact cards, embedded OpenStreetMap iframe, full booking form, breadcrumbs on inner pages.
- Fully responsive mobile→desktop; hover lifts/micro-animations.

## Decisions, constraints & rationale

- Supabase schema: `categories`, `services`, `appointments` (UUID PKs, enum `appointment_status`). RLS: public read on categories/services, public INSERT only on appointments, full access for authenticated admins (no admin dashboard built yet — flagged as likely next step).
- Central typed DB interfaces in `types/database.ts`.
- Seeded data: 4 categories, 6 services (comp-diag, chassis-diag, tire-fitting, oil-service, wheel-alignment, ac-refill; prices 300–800 грн, "грн + фреон" suffix for AC).
- Dependencies beyond defaults added only as needed (router + Supabase client); no extra UI theme/icon packages.
- Working hours: Пн–Пт 09:00–19:00, Сб 09:00–16:00, Нд — вихідний (matches Sunday date blocking).
- Address: м. Київ, вул. Автомобільна, 12Б (навпроти WOG).
- Do not commit any real credentials, keys, or secrets; auth credentials belong only in secure storage/env.

## Open questions & assumptions

- Admin dashboard for viewing/managing appointments is a likely next step (user not yet requested).
- Whether lead-magnet discount form needs distinct backend handling vs. regular appointments — unconfirmed.
- Map pin coordinates may need real values; promo banner content (шиномонтаж, діагностика) assumed per spec.
- Future real phone/address/hours values may replace placeholder-like contact data.