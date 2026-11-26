"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { useLocale } from "next-intl";
import { faq } from "@/data/site-content";
import { pick } from "@/lib/locale";

export function FaqList(): React.ReactElement {
  const locale = useLocale();

  return (
    <Accordion.Root type="single" collapsible className="divide-y divide-white/10 rounded-3xl bg-navy px-5 ring-1 ring-white/10">
      {faq.map((item) => (
        <Accordion.Item key={item.id} value={item.id}>
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 py-4 text-start text-base font-semibold">
              {pick(locale, item.question)}
              <ChevronDown className="h-5 w-5 shrink-0 transition-transform duration-300 group-data-[state=open]:rotate-180" />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="pb-4 leading-7 text-muted">{pick(locale, item.answer)}</Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
