import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useGetOrder } from '../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Package } from 'lucide-react';
import { usePageMeta } from '../hooks/seo/usePageMeta';

export default function OrderTrackingPage() {
  usePageMeta('Track Your Order');
  const [orderId, setOrderId] = useState('');
  const [searchOrderId, setSearchOrderId] = useState('');

  const { data: order, isLoading, error } = useGetOrder(searchOrderId);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchOrderId(orderId);
  };

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      pending: 'Pending',
      confirmed: 'Confirmed',
      processing: 'Processing',
      shipped: 'Shipped',
      delivered: 'Delivered',
      cancelled: 'Cancelled',
    };
    return labels[status] || status;
  };

  return (
    <div className="container py-8">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-8 text-3xl font-bold">Track Your Order</h1>

        <form onSubmit={handleSearch} className="mb-8 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="orderId">Order ID</Label>
            <Input
              id="orderId"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              placeholder="Enter your order ID (e.g., ORD-123)"
            />
          </div>
          <Button type="submit" disabled={isLoading}>
            {isLoading ? 'Searching...' : 'Track Order'}
          </Button>
        </form>

        {searchOrderId && !isLoading && !order && (
          <Card>
            <CardContent className="py-8 text-center">
              <Package className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
              <p className="text-muted-foreground">
                Order not found. Please check your order ID and try again.
              </p>
            </CardContent>
          </Card>
        )}

        {order && (
          <Card>
            <CardHeader>
              <CardTitle>Order Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Order ID</p>
                <p className="font-semibold">{order.orderId}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Status</p>
                <p className="font-semibold">{getStatusLabel(order.status)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Amount</p>
                <p className="font-semibold">₹{Number(order.totalAmount).toLocaleString('en-IN')}</p>
              </div>
              <div>
                <p className="mb-2 text-sm text-muted-foreground">Items</p>
                <div className="space-y-2">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex justify-between text-sm">
                      <span>
                        {item.productName} x {Number(item.quantity)}
                      </span>
                      <span>₹{Number(item.pricePerUnit).toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-2 text-sm text-muted-foreground">Shipping Address</p>
                <p className="text-sm">
                  {order.shippingDetails.name}
                  <br />
                  {order.shippingDetails.address}
                  <br />
                  {order.shippingDetails.city}, {order.shippingDetails.postalCode}
                  <br />
                  {order.shippingDetails.country}
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
