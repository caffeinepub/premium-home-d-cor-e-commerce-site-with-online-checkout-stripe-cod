import { useNavigate, useSearch } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { CheckCircle2 } from 'lucide-react';
import { usePageMeta } from '../hooks/seo/usePageMeta';

export default function OrderSuccessPage() {
  usePageMeta('Order Confirmed');
  const navigate = useNavigate();
  const search = useSearch({ from: '/order-success' }) as { orderId?: string };

  return (
    <div className="container py-16 text-center">
      <CheckCircle2 className="mx-auto mb-6 h-20 w-20 text-green-600" />
      <h1 className="mb-4 text-3xl font-bold">Order Placed Successfully!</h1>
      <p className="mb-2 text-muted-foreground">Thank you for your order.</p>
      {search.orderId && (
        <p className="mb-8 text-lg">
          Your order ID: <span className="font-semibold">{search.orderId}</span>
        </p>
      )}
      <p className="mb-8 text-muted-foreground">
        We will contact you shortly to confirm your order and delivery details.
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
