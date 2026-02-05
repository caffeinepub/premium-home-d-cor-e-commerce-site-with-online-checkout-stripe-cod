import { useNavigate } from '@tanstack/react-router';
import { XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import WhatsAppButton from '../components/contact/WhatsAppButton';
import { usePageMeta } from '../hooks/seo/usePageMeta';

export default function PaymentFailurePage() {
  usePageMeta('Payment Failed');
  const navigate = useNavigate();

  return (
    <div className="container py-16 text-center">
      <XCircle className="mx-auto mb-6 h-20 w-20 text-destructive" />
      <h1 className="mb-4 text-3xl font-bold">Payment Failed</h1>
      <p className="mb-8 text-muted-foreground">
        Your payment could not be processed. Please try again or contact us for assistance.
      </p>
      <div className="flex justify-center gap-4">
        <Button onClick={() => navigate({ to: '/checkout' })}>Try Again</Button>
        <WhatsAppButton variant="outline" />
      </div>
    </div>
  );
}
