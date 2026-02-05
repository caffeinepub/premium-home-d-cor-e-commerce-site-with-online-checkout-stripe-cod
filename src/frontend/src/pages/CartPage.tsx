import { Link, useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../store/cart/CartContext';
import { copy } from '../content/copy';
import { usePageMeta } from '../hooks/seo/usePageMeta';

export default function CartPage() {
  usePageMeta('Shopping Cart');
  const navigate = useNavigate();
  const { items, total, updateQuantity, removeItem } = useCart();

  if (items.length === 0) {
    return (
      <div className="container py-16 text-center">
        <ShoppingBag className="mx-auto mb-4 h-16 w-16 text-muted-foreground" />
        <h1 className="mb-2 text-2xl font-bold">{copy.cart.empty}</h1>
        <p className="mb-6 text-muted-foreground">Add some products to get started</p>
        <Link to="/shop">
          <Button>{copy.cart.continueShopping}</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <h1 className="mb-8 text-3xl font-bold">{copy.cart.title}</h1>

      <div className="grid gap-8 lg:grid-cols-[1fr_350px]">
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.productSlug} className="flex gap-4 rounded-lg border border-border p-4">
              <img
                src={item.imageUrl}
                alt={item.productName}
                className="h-24 w-24 rounded-lg object-cover"
              />
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <h3 className="font-semibold">{item.productName}</h3>
                  <p className="text-sm text-muted-foreground">₹{item.pricePerUnit.toLocaleString('en-IN')}</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateQuantity(item.productSlug, item.quantity - 1)}
                    >
                      -
                    </Button>
                    <span className="w-8 text-center">{item.quantity}</span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateQuantity(item.productSlug, item.quantity + 1)}
                    >
                      +
                    </Button>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeItem(item.productSlug)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="text-right font-semibold">
                ₹{(item.pricePerUnit * item.quantity).toLocaleString('en-IN')}
              </div>
            </div>
          ))}
        </div>

        <div className="h-fit rounded-lg border border-border p-6">
          <h2 className="mb-4 text-xl font-semibold">Order Summary</h2>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">{copy.cart.subtotal}</span>
              <span>₹{total.toLocaleString('en-IN')}</span>
            </div>
            <div className="border-t border-border pt-2">
              <div className="flex justify-between font-semibold">
                <span>{copy.cart.total}</span>
                <span>₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
          <Button className="mt-6 w-full" size="lg" onClick={() => navigate({ to: '/checkout' })}>
            {copy.cart.proceedToCheckout}
          </Button>
        </div>
      </div>
    </div>
  );
}
