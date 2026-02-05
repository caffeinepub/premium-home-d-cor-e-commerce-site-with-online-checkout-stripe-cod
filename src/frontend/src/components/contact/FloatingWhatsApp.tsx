import { SiWhatsapp } from 'react-icons/si';
import { brandContact } from '../../config/brandContact';

export default function FloatingWhatsApp() {
  const handleClick = () => {
    const url = `https://wa.me/${brandContact.whatsapp.number}?text=${encodeURIComponent(
      brandContact.whatsapp.message
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
      aria-label="Chat on WhatsApp"
    >
      <SiWhatsapp className="h-7 w-7" />
    </button>
  );
}
