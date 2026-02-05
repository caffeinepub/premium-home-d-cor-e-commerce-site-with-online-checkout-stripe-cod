import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Shield, Truck, RotateCcw } from 'lucide-react';
import { useGetAllProducts } from '../hooks/useQueries';
import ProductCard from '../components/products/ProductCard';
import InstagramShowcase from '../components/social/InstagramShowcase';
import { copy } from '../content/copy';
import { usePageMeta } from '../hooks/seo/usePageMeta';

export default function HomePage() {
  usePageMeta(
    `${copy.site.name} - ${copy.site.tagline}`,
    'Premium metal wall hooks and decorative items for modern Indian homes. Shop quality home décor products with fast delivery.'
  );

  const { data: products = [], isLoading } = useGetAllProducts();
  const featuredProducts = products.slice(0, 4);

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-background to-muted/30">
        <div className="container py-20 md:py-32">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
                {copy.home.hero.title}
              </h1>
              <p className="mb-8 text-lg text-muted-foreground md:text-xl">{copy.home.hero.subtitle}</p>
              <Link to="/shop">
                <Button size="lg" className="text-lg">
                  {copy.home.hero.cta}
                </Button>
              </Link>
            </div>
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
              <img
                src="/assets/generated/hero-banner.dim_1600x600.png"
                alt="Hero banner"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="mb-2 text-3xl font-bold">{copy.home.featured.title}</h2>
            <p className="text-muted-foreground">{copy.home.featured.subtitle}</p>
          </div>
          {isLoading ? (
            <div className="text-center text-muted-foreground">Loading products...</div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredProducts.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          )}
          <div className="mt-8 text-center">
            <Link to="/shop">
              <Button variant="outline" size="lg">
                View All Products
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-muted/30 py-16">
        <div className="container">
          <h2 className="mb-12 text-center text-3xl font-bold">{copy.home.trust.title}</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="mb-2 text-xl font-semibold">{copy.home.trust.quality}</h3>
              <p className="text-muted-foreground">{copy.home.trust.qualityDesc}</p>
            </div>
            <div className="text-center">
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Truck className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="mb-2 text-xl font-semibold">{copy.home.trust.delivery}</h3>
              <p className="text-muted-foreground">{copy.home.trust.deliveryDesc}</p>
            </div>
            <div className="text-center">
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <RotateCcw className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="mb-2 text-xl font-semibold">{copy.home.trust.support}</h3>
              <p className="text-muted-foreground">{copy.home.trust.supportDesc}</p>
            </div>
          </div>
        </div>
      </section>

      <InstagramShowcase />
    </div>
  );
}
