'use client';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export default function FaqList({ faqs }) {
  return (
    <Accordion type="single" collapsible className="w-full rounded-2xl border bg-card px-[calc(var(--gutter)*0.9)] shadow-card">
      {faqs.map((f, i) => (
        <AccordionItem key={f.q} value={`faq-${i}`} className="last:border-b-0">
          <AccordionTrigger>{f.q}</AccordionTrigger>
          <AccordionContent>{f.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
