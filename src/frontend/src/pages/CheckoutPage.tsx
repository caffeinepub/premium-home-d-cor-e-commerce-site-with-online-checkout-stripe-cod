import { useNavigate } from '@tanstack/react-router';
import { useCart } from '../store/cart/CartContext';
import CheckoutForm from '../components/checkout/CheckoutForm';
import StripePaymentButton from '../components/stripe/StripePaymentButton';
import { useCreateOrder } from '../hooks/orders/useCreateOrder';
import { toast } from 'sonner';
import { copy } from '../content/copy';
import { useState } from 'react';
import type { ShippingDetails, OrderItem, ShoppingItem } from '../backend';
import { usePageMeta } from '../hooks/seo/usePageMeta';

export default function CheckoutPage() {
  usePageMeta('Checkout');
  const navigate = useNavigate();
  const { items, buyNowItems, clearCart, clearBuyNow } = useCart();
  const createOrder = useCreateOrder();

  const [shippingDetails, setShippingDetails] = useState<ShippingDetails | null>(null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<'cod' | 'stripe'>('cod');

  const checkoutItems = buyNowItems.length > 0 ? buyNowItems : items;

  if (checkoutItems.length === 0) {
    navigate({ to: '/cart' });
    return null;
  }

  const total = checkoutItems.reduce((sum, item) => sum + item.pricePerUnit * item.quantity, 0);

  const handleFormSubmit = async (details: ShippingDetails, paymentMethod: 'cod' | 'stripe') => {
    setShippingDetails(details);
    setSelectedPaymentMethod(paymentMethod);

    if (paymentMethod === 'cod') {
      try {
        const orderItems: OrderItem[] = checkoutItems.map((item) => ({
          productSlug: item.productSlug,
          productName: item.productName,
          quantity: BigInt(item.quantity),
          pricePerUnit: BigInt(item.pricePerUnit),
        }));

        const orderId = await createOrder.mutateAsync({
          items: orderItems,
          shippingDetails: details,
          paymentMethod: { __kind__: 'cashOnDelivery', cashOnDelivery: null },
        });

        if (buyNowItems.length > 0) {
          clearBuyNow();
        } else {
          clearCart();
        }

        navigate({ to: '/order-success', search: { orderId } });
      } catch (error) {
        toast.error('Failed to place order. Please try again.');
      }
    }
  };

  const stripeItems: ShoppingItem[] = checkoutItems.map((item) => ({
    productName: item.productName,
    productDescription: item.productName,
    priceInCents: BigInt(item.pricePerUnit * 100),
    quantity: BigInt(item.quantity),
    currency: 'INR',
  }));

  return (
    <div className="container py-8">
      <h1 className="mb-8 text-3xl font-bold">{copy.checkout.title}</h1>

      <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
        <div>
          <CheckoutForm onSubmit={handleFormSubmit} isProcessing={createOrder.isPending} />
        </div>

        <div className="h-fit rounded-lg border border-border p-6">
          <h2 className="mb-4 text-xl font-semibold">Order Summary</h2>
          <div className="mb-4 space-y-2">
            {checkoutItems.map((item) => (
              <div key={item.productSlug} className="flex justify-between text-sm">
                <span>
                  {item.productName} x {item.quantity}
                </span>
                <span>₹{(item.pricePerUnit * item.quantity).toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-border pt-4">
            <div className="flex justify-between font-semibold">
              <span>{copy.cart.total}</span>
              <span>₹{total.toLocaleString('en-IN')}</span>
            </div>
          </div>

          {shippingDetails && selectedPaymentMethod === 'stripe' && (
            <div className="mt-6">
              <StripePaymentButton
                items={stripeItems}
                onSuccess={() => {
                  if (buyNowItems.length > 0) {
                    clearBuyNow();
                  } else {
                    clearCart();
                  }
                }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
