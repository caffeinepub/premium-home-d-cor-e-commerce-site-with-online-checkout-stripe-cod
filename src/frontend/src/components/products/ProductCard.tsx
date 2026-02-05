import { Link } from '@tanstack/react-router';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';
import type { Product } from '../../backend';
import { useCart } from '../../store/cart/CartContext';
import { toast } from 'sonner';
import { copy } from '../../content/copy';
import { useNavigate } from '@tanstack/react-router';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem, buyNow } = useCart();
  const navigate = useNavigate();
  const price = Number(product.price);
  const inStock = Number(product.stock) > 0;

  // Use primary image from imageUrls array, fallback to imageUrl for backward compatibility
  const primaryImage = product.imageUrls && product.imageUrls.length > 0 
    ? product.imageUrls[0] 
    : product.imageUrl;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      productSlug: product.slug,
      productName: product.name,
      pricePerUnit: price,
      imageUrl: primaryImage,
    });
    toast.success('Added to cart');
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    buyNow({
      productSlug: product.slug,
      productName: product.name,
      pricePerUnit: price,
      imageUrl: primaryImage,
    });
    navigate({ to: '/checkout' });
  };

  return (
    <Link to="/products/$slug" params={{ slug: product.slug }}>
      <Card className="group h-full overflow-hidden transition-shadow hover:shadow-lg">
        <div className="aspect-square overflow-hidden bg-muted">
          <img
            src={primaryImage}
            alt={product.name}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
            loading="lazy"
          />
        </div>
        <CardContent className="p-4">
          <h3 className="mb-1 font-semibold">{product.name}</h3>
          <p className="mb-2 line-clamp-2 text-sm text-muted-foreground">{product.description}</p>
          <p className="text-lg font-bold">₹{price.toLocaleString('en-IN')}</p>
          {!inStock && <p className="mt-1 text-sm text-destructive">{copy.product.outOfStock}</p>}
        </CardContent>
        <CardFooter className="flex gap-2 p-4 pt-0">
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={handleAddToCart}
            disabled={!inStock}
          >
            <ShoppingCart className="mr-2 h-4 w-4" />
            {copy.product.addToCart}
          </Button>
          <Button size="sm" className="flex-1" onClick={handleBuyNow} disabled={!inStock}>
            {copy.product.buyNow}
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
}
