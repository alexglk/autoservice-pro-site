import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useQuery } from '@tanstack/react-query';
import { Loader2, User } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/lib/supabase';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { AppointmentInsert, ServiceWithCategory } from '@/types/database';

export const TIME_SLOTS = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30', '17:00', '17:30', '18:00', '18:30',
];

const bookingSchema = z.object({
  service_id: z.string().uuid().nullable().optional(),
  client_name: z.string().min(2, 'Вкажіть імʼя (мінімум 2 символи)'),
  client_phone: z
    .string()
    .regex(/^\+380\d{9}$/, 'Введіть коректний номер у форматі +38 (0XX) XXX-XX-XX'),
  car_model: z.string().optional(),
  preferred_date: z.string().min(1, 'Оберіть дату візиту'),
  preferred_time: z.string().min(1, 'Оберіть зручний час'),
  comment: z.string().optional(),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

function formatPhone(value: string): string {
  const digits = value.replace(/\D/g, '');
  let local = digits;
  if (local.startsWith('380')) local = local.slice(3);
  if (!local.startsWith('0') && local.length > 0) local = '0' + local;
  local = local.slice(0, 10);
  if (!local) return '';
  let out = '+38 (' + local.slice(0, 3);
  if (local.length >= 3) out += ')';
  if (local.length > 3) out += ' ' + local.slice(3, 6);
  if (local.length > 6) out += '-' + local.slice(6, 8);
  if (local.length > 8) out += '-' + local.slice(8, 10);
  return out;
}

function isDisabledDay(date: Date): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date < today || date.getDay() === 0;
}

interface BookingFormProps {
  preselectedServiceId?: string | null;
  onSuccess?: () => void;
  className?: string;
}

export function BookingForm({
  preselectedServiceId,
  onSuccess,
  className,
}: BookingFormProps) {
  const { data: services } = useQuery({
    queryKey: ['services'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('services')
        .select('*, categories(id, slug, name)')
        .order('created_at');
      if (error) throw error;
      return (data ?? []) as ServiceWithCategory[];
    },
  });

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      service_id: preselectedServiceId ?? null,
      client_name: '',
      client_phone: '',
      car_model: '',
      preferred_date: '',
      preferred_time: '',
      comment: '',
    },
  });

  const [submitError, setSubmitError] = useState<string | null>(null);
  const selectedServiceId = watch('service_id');
  const selectedTime = watch('preferred_time');

  const minDate = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const onSubmit = async (values: BookingFormValues) => {
    setSubmitError(null);
    const payload: AppointmentInsert = {
      service_id: values.service_id || null,
      client_name: values.client_name.trim(),
      client_phone: values.client_phone,
      car_model: values.car_model?.trim() || null,
      preferred_date: values.preferred_date,
      preferred_time: values.preferred_time,
      comment: values.comment?.trim() || null,
    };
    const { error } = await supabase.from('appointments').insert(payload);
    if (error) {
      setSubmitError('Не вдалося відправити заявку. Спробуйте ще раз або зателефонуйте нам.');
      toast.error('Помилка відправки заявки. Спробуйте ще раз.');
      return;
    }
    onSuccess?.();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={cn('space-y-5', className)} noValidate>
      <div className="space-y-2">
        <Label htmlFor="bf-service">Послуга</Label>
        <Select
          value={selectedServiceId ?? undefined}
          onValueChange={(v) => setValue('service_id', v, { shouldValidate: true })}
        >
          <SelectTrigger id="bf-service">
            <SelectValue placeholder="Оберіть послугу (за бажанням)" />
          </SelectTrigger>
          <SelectContent>
            {services?.map((s) => (
              <SelectItem key={s.id} value={s.id}>
                {s.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="bf-name">
            Ім&apos;я <span className="text-destructive">*</span>
          </Label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input id="bf-name" className="pl-9" placeholder="Ваше ім'я" {...register('client_name')} />
          </div>
          {errors.client_name && (
            <p className="text-xs text-destructive">{errors.client_name.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="bf-phone">
            Телефон <span className="text-destructive">*</span>
          </Label>
          <Input
            id="bf-phone"
            type="tel"
            inputMode="tel"
            placeholder="+38 (0XX) XXX-XX-XX"
            {...register('client_phone', {
              onChange: (e) => setValue('client_phone', formatPhone(e.target.value)),
            })}
          />
          {errors.client_phone && (
            <p className="text-xs text-destructive">{errors.client_phone.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="bf-car">Марка та модель авто</Label>
        <Input id="bf-car" placeholder="Наприклад, Volkswagen Passat B8" {...register('car_model')} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="bf-date">
            Дата візиту <span className="text-destructive">*</span>
          </Label>
          <Input
            id="bf-date"
            type="date"
            min={minDate}
            {...register('preferred_date')}
            onChange={(e) => {
              const value = e.target.value;
              if (!value) return;
              const date = new Date(value + 'T00:00:00');
              if (isDisabledDay(date)) {
                setValue('preferred_date', '');
                toast.error('Неділя — вихідний. Оберіть інший день (Пн–Сб).');
              }
            }}
          />
          {errors.preferred_date && (
            <p className="text-xs text-destructive">{errors.preferred_date.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label>
            Час візиту <span className="text-destructive">*</span>
          </Label>
          <Select
            value={selectedTime || undefined}
            onValueChange={(v) => setValue('preferred_time', v, { shouldValidate: true })}
          >
            <SelectTrigger>
              <SelectValue placeholder="09:00 – 18:30" />
            </SelectTrigger>
            <SelectContent>
              {TIME_SLOTS.map((t) => (
                <SelectItem key={t} value={t}>
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.preferred_time && (
            <p className="text-xs text-destructive">{errors.preferred_time.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="bf-comment">Коментар</Label>
        <Textarea
          id="bf-comment"
          rows={3}
          placeholder="Опишіть несправність або побажання (необов'язково)"
          {...register('comment')}
        />
      </div>

      {submitError && (
        <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {submitError}
        </p>
      )}

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Відправка запису...
          </>
        ) : (
          'Записатися'
        )}
      </Button>
    </form>
  );
}
