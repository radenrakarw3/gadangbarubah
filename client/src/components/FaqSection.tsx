import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useSiteText } from "@/lib/siteText";

const FAQ_NUMBERS = [1, 2, 3, 4, 5, 6] as const;

export default function FaqSection() {
  const { t } = useSiteText();

  return (
    <Accordion type="single" collapsible className="mx-auto max-w-3xl">
      {FAQ_NUMBERS.map((n) => (
        <AccordionItem key={n} value={`faq-${n}`}>
          <AccordionTrigger className="py-5 text-left text-base font-semibold">
            {t(`faq.${n}.question`)}
          </AccordionTrigger>
          <AccordionContent className="whitespace-pre-line text-base leading-relaxed text-muted-foreground">
            {t(`faq.${n}.answer`)}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
