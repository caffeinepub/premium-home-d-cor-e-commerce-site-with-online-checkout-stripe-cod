import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetProductBySlug } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { ShoppingCart, ArrowLeft } from 'lucide-react';
import { useCart } from '../store/cart/CartContext';
import { toast } from 'sonner';
import { copy } from '../content/copy';
import ReviewsSection from '../components/reviews/ReviewsSection';
import { useState } from 'react';
import { usePageMeta } from '../hooks/seo/usePageMeta';

export default function ProductDetailPage() {
  const { slug } = useParams({ from: '/products/$slug' });
  const navigate = useNavigate();
  const { data: product, isLoading } = useGetProductBySlug(slug);
  const { addItem, buyNow } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  usePageMeta(
    product ? `${product.name} - Metal Wall Hook | Decorative Home Décor` : 'Product Details',
    product?.description
  );

  if (isLoading) {
    return (
      <div className="container py-16 text-center">
        <p className="text-muted-foreground">Loading product...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container py-16 text-center">
        <p className="mb-4 text-muted-foreground">Product not found</p>
        <Button onClick={() => navigate({ to: '/shop' })}>Back to Shop</Button>
      </div>
    );
  }

  const price = Number(product.price);
  const inStock = Number(product.stock) > 0;

  // Get all images, fallback to single imageUrl for backward compatibility
  const images = product.imageUrls && product.imageUrls.length > 0 
    ? product.imageUrls 
    : [product.imageUrl];
  
  const currentImage = images[selectedImageIndex];

  const handleAddToCart = () => {
    addItem(
      {
        productSlug: product.slug,
        productName: product.name,
        pricePerUnit: price,
        imageUrl: images[0],
      },
      quantity
    );
    toast.success('Added to cart');
  };

  const handleBuyNow = () => {
    buyNow(
      {
        productSlug: product.slug,
        productName: product.name,
        pricePerUnit: price,
        imageUrl: images[0],
      },
      quantity
    );
    navigate({ to: '/checkout' });
  };

  return (
    <div className="container py-8">
      <Button variant="ghost" onClick={() => navigate({ to: '/shop' })} className="mb-6">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Shop
      </Button>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="aspect-square overflow-hidden rounded-lg bg-muted">
            <img 
              src={currentImage} 
              alt={`${product.name} - Image ${selectedImageIndex + 1}`} 
              className="h-full w-full object-cover" 
            />
          </div>
          
          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`aspect-square overflow-hidden rounded-md border-2 transition-all ${
                    selectedImageIndex === index 
                      ? 'border-primary ring-2 ring-primary ring-offset-2' 
                      : 'border-transparent hover:border-muted-foreground/50'
                  }`}
                >
                  <img 
                    src={image} 
                    alt={`${product.name} thumbnail ${index + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div>
            <h1 className="mb-2 text-3xl font-bold">{product.name}</h1>
            <p className="text-sm text-muted-foreground">{product.category}</p>
          </div>

          <div>
            <p className="text-3xl font-bold">₹{price.toLocaleString('en-IN')}</p>
            <p className={`mt-1 text-sm ${inStock ? 'text-green-600' : 'text-destructive'}`}>
              {inStock ? copy.product.inStock : copy.product.outOfStock}
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-lg font-semibold">Description</h2>
            <p className="text-muted-foreground">{product.description}</p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <label className="text-sm font-medium">Quantity:</label>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={!inStock}
                >
                  -
                </Button>
                <span className="w-12 text-center">{quantity}</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setQuantity(quantity + 1)}
                  disabled={!inStock}
                >
                  +
                </Button>
              </div>
            </div>

            <div className="flex gap-4">
              <Button variant="outline" className="flex-1" onClick={handleAddToCart} disabled={!inStock}>
                <ShoppingCart className="mr-2 h-4 w-4" />
                {copy.product.addToCart}
              </Button>
              <Button className="flex-1" onClick={handleBuyNow} disabled={!inStock}>
                {copy.product.buyNow}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16">
        <ReviewsSection productSlug={product.slug} />
      </div>
    </div>
  );
}
