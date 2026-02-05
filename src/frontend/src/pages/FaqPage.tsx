import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { usePageMeta } from '../hooks/seo/usePageMeta';

export default function FaqPage() {
  usePageMeta('Frequently Asked Questions');

  const faqs = [
    {
      question: 'What payment methods do you accept?',
      answer:
        'We accept Cash on Delivery (COD) and online payments via credit/debit cards through our secure payment gateway.',
    },
    {
      question: 'How long does delivery take?',
      answer:
        'We typically deliver within 5-7 business days across India. You will receive tracking information once your order is shipped.',
    },
    {
      question: 'What is your return policy?',
      answer:
        'We offer a 7-day return policy. If you are not satisfied with your purchase, you can return it within 7 days of delivery for a full refund or exchange.',
    },
    {
      question: 'Are your products durable?',
      answer:
        'Yes! All our products are made from premium-grade materials and are built to last. We stand behind the quality of every item we sell.',
    },
    {
      question: 'Do you ship across India?',
      answer:
        'Yes, we ship to all major cities and towns across India. Shipping charges may vary based on your location.',
    },
    {
      question: 'How can I track my order?',
      answer:
        'You can track your order using the order ID sent to you via email or SMS. Visit our Track Order page and enter your order ID to see the current status.',
    },
    {
      question: 'Can I cancel my order?',
      answer:
        'Yes, you can cancel your order before it is shipped. Please contact us immediately via WhatsApp or email with your order ID.',
    },
    {
      question: 'Are the products easy to install?',
      answer:
        'Yes, our wall hooks and decorative items come with easy installation instructions. Most products can be installed with basic tools.',
    },
  ];

  return (
    <div className="container py-16">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-8 text-4xl font-bold">Frequently Asked Questions</h1>
        <p className="mb-8 text-muted-foreground">
          Find answers to common questions about our products, shipping, and policies.
        </p>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}
