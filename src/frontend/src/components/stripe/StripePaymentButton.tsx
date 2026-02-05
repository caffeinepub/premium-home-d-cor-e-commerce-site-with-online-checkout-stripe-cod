import { Button } from '@/components/ui/button';
import { useCreateCheckoutSession } from '../../hooks/stripe/useCreateCheckoutSession';
import type { ShoppingItem } from '../../backend';
import { toast } from 'sonner';

interface StripePaymentButtonProps {
  items: ShoppingItem[];
  onSuccess?: () => void;
  disabled?: boolean;
}

export default function StripePaymentButton({ items, onSuccess, disabled }: StripePaymentButtonProps) {
  const createSession = useCreateCheckoutSession();

  const handlePayment = async () => {
    try {
      const session = await createSession.mutateAsync(items);
      if (!session?.url) {
        throw new Error('Stripe session missing url');
      }
      onSuccess?.();
      window.location.href = session.url;
    } catch (error) {
      toast.error('Failed to start payment. Please try again.');
    }
  };

  return (
    <Button
      onClick={handlePayment}
      disabled={disabled || createSession.isPending}
      size="lg"
      className="w-full"
    >
      {createSession.isPending ? 'Processing...' : 'Pay Now'}
    </Button>
  );
}
