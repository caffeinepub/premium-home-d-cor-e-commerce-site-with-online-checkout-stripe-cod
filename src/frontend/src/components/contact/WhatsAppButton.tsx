import { Button } from '@/components/ui/button';
import { SiWhatsapp } from 'react-icons/si';
import { brandContact } from '../../config/brandContact';

interface WhatsAppButtonProps {
  className?: string;
  variant?: 'default' | 'outline' | 'ghost';
}

export default function WhatsAppButton({ className, variant = 'default' }: WhatsAppButtonProps) {
  const handleClick = () => {
    const url = `https://wa.me/${brandContact.whatsapp.number}?text=${encodeURIComponent(
      brandContact.whatsapp.message
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <Button onClick={handleClick} variant={variant} className={className}>
      <SiWhatsapp className="mr-2 h-5 w-5" />
      Chat on WhatsApp
    </Button>
  );
}
