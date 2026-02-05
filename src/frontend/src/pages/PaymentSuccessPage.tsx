import { useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePageMeta } from '../hooks/seo/usePageMeta';

export default function PaymentSuccessPage() {
  usePageMeta('Payment Successful');
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sessionId = params.get('session_id');
    console.log('Payment successful, session:', sessionId);
  }, []);

  return (
    <div className="container py-16 text-center">
      <CheckCircle2 className="mx-auto mb-6 h-20 w-20 text-green-600" />
      <h1 className="mb-4 text-3xl font-bold">Payment Successful!</h1>
      <p className="mb-8 text-muted-foreground">
        Your payment has been processed successfully. We will send you an order confirmation shortly.
      </p>
      <div className="flex justify-center gap-4">
        <Button onClick={() => navigate({ to: '/shop' })}>Continue Shopping</Button>
        <Button variant="outline" onClick={() => navigate({ to: '/track-order' })}>
          Track Order
        </Button>
      </div>
    </div>
  );
}
