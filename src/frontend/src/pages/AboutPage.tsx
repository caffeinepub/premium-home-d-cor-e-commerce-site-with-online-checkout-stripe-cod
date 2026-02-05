import { usePageMeta } from '../hooks/seo/usePageMeta';

export default function AboutPage() {
  usePageMeta('About Us - Our Story & Quality Promise');

  return (
    <div className="container py-16">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-8 text-4xl font-bold">About Us</h1>

        <div className="space-y-6 text-muted-foreground">
          <section>
            <h2 className="mb-4 text-2xl font-semibold text-foreground">Our Story</h2>
            <p>
              Welcome to Décor Haven, your trusted destination for premium home décor and utility products. We
              specialize in high-quality metal wall hooks and decorative items designed for modern Indian homes.
            </p>
            <p className="mt-4">
              Founded with a passion for combining functionality with aesthetics, we believe that every home
              deserves beautiful, durable products that make daily life easier and more elegant.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-foreground">Our Quality Promise</h2>
            <p>
              We are committed to delivering only the finest products to our customers. Every item in our
              collection is:
            </p>
            <ul className="mt-4 list-inside list-disc space-y-2">
              <li>Made from premium-grade materials for lasting durability</li>
              <li>Carefully inspected for quality before shipping</li>
              <li>Designed to complement modern Indian home aesthetics</li>
              <li>Backed by our customer satisfaction guarantee</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-foreground">Why Choose Us</h2>
            <p>
              We understand the needs of Indian households and offer products that are both practical and
              stylish. With fast delivery across India, easy returns, and dedicated customer support, we make
              shopping for home décor simple and enjoyable.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
