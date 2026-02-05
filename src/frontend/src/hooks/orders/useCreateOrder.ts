import { useMutation } from '@tanstack/react-query';
import { useActor } from '../useActor';
import type { OrderItem, ShippingDetails, PaymentMethod } from '../../backend';

export function useCreateOrder() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async ({
      items,
      shippingDetails,
      paymentMethod,
    }: {
      items: OrderItem[];
      shippingDetails: ShippingDetails;
      paymentMethod: PaymentMethod;
    }): Promise<string> => {
      if (!actor) throw new Error('Actor not available');
      const orderId = await actor.createOrder(items, shippingDetails, paymentMethod);
      return orderId;
    },
  });
}
