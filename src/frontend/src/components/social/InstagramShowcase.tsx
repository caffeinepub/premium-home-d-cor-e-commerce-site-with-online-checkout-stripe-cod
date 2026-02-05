import { SiInstagram } from 'react-icons/si';
import { Button } from '@/components/ui/button';
import { brandContact } from '../../config/brandContact';

export default function InstagramShowcase() {
  const images = [
    '/assets/generated/product-placeholder-1.dim_800x800.png',
    '/assets/generated/product-placeholder-2.dim_800x800.png',
    '/assets/generated/product-placeholder-3.dim_800x800.png',
  ];

  return (
    <section className="py-16">
      <div className="container">
        <div className="mb-8 text-center">
          <h2 className="mb-2 text-3xl font-bold">Follow Us on Instagram</h2>
          <p className="text-muted-foreground">Get inspired by our latest designs and customer photos</p>
        </div>
        <div className="mb-8 grid grid-cols-3 gap-4">
          {images.map((img, index) => (
            <div key={index} className="aspect-square overflow-hidden rounded-lg">
              <img src={img} alt={`Instagram post ${index + 1}`} className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
        <div className="text-center">
          <Button
            size="lg"
            onClick={() => window.open(brandContact.instagram.url, '_blank', 'noopener,noreferrer')}
          >
            <SiInstagram className="mr-2 h-5 w-5" />
            Follow {brandContact.instagram.handle}
          </Button>
        </div>
      </div>
    </section>
  );
}
