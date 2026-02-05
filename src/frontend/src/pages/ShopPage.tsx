import { useState, useMemo } from 'react';
import { useGetAllProducts, useGetAllCategories } from '../hooks/useQueries';
import ProductCard from '../components/products/ProductCard';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { copy } from '../content/copy';
import { usePageMeta } from '../hooks/seo/usePageMeta';

export default function ShopPage() {
  usePageMeta(
    'Shop Metal Wall Hooks & Decorative Items | Premium Home Décor',
    'Browse our collection of premium metal wall hooks, decorative wall hooks, and home décor items. Quality products for modern Indian homes.'
  );

  const { data: products = [], isLoading } = useGetAllProducts();
  const { data: categories = [] } = useGetAllCategories();

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);

  const maxPrice = useMemo(() => {
    if (products.length === 0) return 10000;
    return Math.max(...products.map((p) => Number(p.price)));
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const price = Number(product.price);
      const categoryMatch = selectedCategory === 'all' || product.category === selectedCategory;
      const priceMatch = price >= priceRange[0] && price <= priceRange[1];
      return categoryMatch && priceMatch;
    });
  }, [products, selectedCategory, priceRange]);

  return (
    <div className="container py-8">
      <h1 className="mb-8 text-3xl font-bold">{copy.shop.title}</h1>

      <div className="grid gap-8 lg:grid-cols-[250px_1fr]">
        <aside className="space-y-6">
          <div>
            <h2 className="mb-4 text-lg font-semibold">{copy.shop.filters}</h2>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Category</Label>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{copy.shop.allCategories}</SelectItem>
                    {categories.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>{copy.shop.priceRange}</Label>
                <div className="pt-2">
                  <Slider
                    min={0}
                    max={maxPrice}
                    step={100}
                    value={priceRange}
                    onValueChange={(value) => setPriceRange(value as [number, number])}
                  />
                  <div className="mt-2 flex justify-between text-sm text-muted-foreground">
                    <span>₹{priceRange[0]}</span>
                    <span>₹{priceRange[1]}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </aside>

        <div>
          {isLoading ? (
            <div className="text-center text-muted-foreground">Loading products...</div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center text-muted-foreground">{copy.shop.noProducts}</div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
