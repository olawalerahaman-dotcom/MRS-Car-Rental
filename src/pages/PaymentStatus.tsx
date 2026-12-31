import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Clock, XCircle, Loader2, MessageSquare } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import Seo from '@/components/Seo';

type StatusResponse = {
  reference: string;
  paymentStatus: 'pending' | 'paid' | 'refunded';
  bookingStatus: string | null;
  amount: number;
  currency: string;
  startDate: string | null;
  endDate: string | null;
  car: string | null;
};

export default function PaymentStatus() {
  const [params] = useSearchParams();
  const reference = params.get('reference') ?? params.get('transaction_ref') ?? '';
  const [status, setStatus] = useState<StatusResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [checking, setChecking] = useState(true);
  const attempts = useRef(0);

  useEffect(() => {
    if (!reference) {
      setError('No payment reference was provided.');
      setChecking(false);
      return;
    }

    let active = true;
    let timer: number | undefined;

    const poll = async () => {
      attempts.current += 1;
      const { data, error: fnError } = await supabase.functions.invoke('payment-status', {
        body: { reference },
      });
      if (!active) return;

      if (fnError || data?.error) {
        setError(data?.error ?? 'We could not check your payment right now.');
        setChecking(false);
        return;
      }

      setStatus(data as StatusResponse);

      // Keep polling while the webhook confirmation is still in flight (~60s).
      if (data.paymentStatus === 'pending' && attempts.current < 12) {
        timer = window.setTimeout(poll, 5000);
      } else {
        setChecking(false);
      }
    };

    poll();
    return () => {
      active = false;
      if (timer) window.clearTimeout(timer);
    };
  }, [reference]);

  const paid = status?.paymentStatus === 'paid';
  const pending = status?.paymentStatus === 'pending';

  return (
    <>
      <Seo
        title="Payment Status | MRS Car Rental"
        description="Check the status of your MRS Car Rental booking payment."
        path="/payment-status"
      />
      <main className="min-h-[70vh] bg-background px-4 py-16 sm:py-24">
        <div className="mx-auto max-w-2xl rounded-[2rem] border border-border/70 bg-card p-6 text-center text-card-foreground shadow-elegant sm:p-10">
          {error ? (
            <>
              <XCircle className="mx-auto mb-4 h-14 w-14 text-destructive" />
              <h1 className="mb-2 font-display text-3xl font-semibold text-foreground">Payment status unavailable</h1>
              <p className="mb-6 text-muted-foreground">{error}</p>
            </>
          ) : paid ? (
            <>
              <CheckCircle2 className="mx-auto mb-4 h-14 w-14 text-success-green" />
              <h1 className="mb-2 font-display text-3xl font-semibold text-foreground">Payment successful</h1>
              <p className="mb-6 text-muted-foreground">
                Your booking is confirmed. Our team will contact you shortly with your pickup details.
              </p>
            </>
          ) : pending ? (
            <>
              {checking ? (
                <Loader2 className="mx-auto mb-4 h-14 w-14 animate-spin text-primary" />
              ) : (
                <Clock className="mx-auto mb-4 h-14 w-14 text-primary" />
              )}
              <h1 className="mb-2 font-display text-3xl font-semibold text-foreground">
                {checking ? 'Verifying your payment…' : 'Payment pending verification'}
              </h1>
              <p className="mb-6 text-muted-foreground">
                We are confirming your payment with our payment provider. This usually takes a few moments. Your booking
                is only confirmed once payment is verified - you do not need to pay again.
              </p>
            </>
          ) : (
            <>
              <Loader2 className="mx-auto mb-4 h-14 w-14 animate-spin text-primary" />
              <h1 className="mb-2 font-display text-3xl font-semibold text-foreground">Checking your payment…</h1>
            </>
          )}

          {status && (
            <div className="mb-6 space-y-2 rounded-2xl border border-border/70 bg-muted p-5 text-left text-sm sm:p-6">
              <p><strong>Reference:</strong> {status.reference}</p>
              {status.car && <p><strong>Car:</strong> {status.car}</p>}
              {status.startDate && <p><strong>Dates:</strong> {status.startDate} to {status.endDate}</p>}
              <p><strong>Amount:</strong> {status.currency} {Number(status.amount).toLocaleString()}</p>
              <p><strong>Booking status:</strong> {status.bookingStatus ?? 'pending'}</p>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/2348026149390"
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-btn justify-center"
            >
              <MessageSquare className="h-5 w-5" />
              WhatsApp Us
            </a>
            <Link to="/" className="btn-outline flex items-center justify-center gap-2">
              Back to Home
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}