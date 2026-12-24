import { useEffect, useState } from 'react';
import { CheckCircle2, PartyPopper } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { BookingForm } from '@/components/booking/BookingForm';
import { useBookingStore } from '@/store/bookingStore';

export function BookingModal() {
  const { isOpen, preselectedServiceId, closeBooking } = useBookingStore();
  const [status, setStatus] = useState<'idle' | 'success'>('idle');

  useEffect(() => {
    if (isOpen) setStatus('idle');
  }, [isOpen]);

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && closeBooking()}>
      <DialogContent className="max-h-[90vh] p-0 sm:max-w-lg">
        {status === 'success' ? (
          <div className="flex flex-col items-center px-6 py-12 text-center">
            <span className="animate-scale-in flex h-16 w-16 items-center justify-center rounded-full bg-primary/15">
              <CheckCircle2 className="h-9 w-9 text-primary" />
            </span>
            <DialogHeader className="mt-5 space-y-2">
              <DialogTitle className="text-xl">Заявку прийнято!</DialogTitle>
              <DialogDescription className="text-base">
                Ми зателефонуємо вам протягом 10 хвилин, щоб підтвердити візит.
              </DialogDescription>
            </DialogHeader>
            <Button className="mt-6 w-full" onClick={closeBooking}>
              Закрити
            </Button>
          </div>
        ) : (
          <div className="max-h-[90vh] overflow-y-auto px-6 py-6">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-xl">
                <PartyPopper className="h-5 w-5 text-primary" />
                Швидкий запис на сервіс
              </DialogTitle>
              <DialogDescription>
                Залиште заявку — адміністратор зв&apos;яжеться з вами протягом 10 хвилин.
              </DialogDescription>
            </DialogHeader>
            <div className="mt-5">
              <BookingForm
                key={preselectedServiceId ?? 'default'}
                preselectedServiceId={preselectedServiceId}
                onSuccess={() => setStatus('success')}
              />
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
