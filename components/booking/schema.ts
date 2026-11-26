import { z } from "zod";
import type { Locale } from "@/i18n/routing";
import type { TicketTier } from "@/data/types";

export function bookingSchema(locale: Locale) {
  const ar = locale !== "en";
  return z.object({
    eventSlug: z.string().min(1, ar ? "اختر الفعالية." : "Choose an event."),
    tier: z.enum(["standard", "vip"]),
    quantity: z.number().int().min(1).max(8),
    fullName: z.string().trim().min(2, ar ? "اكتب الاسم كاملًا." : "Enter the full name."),
    email: z.string().trim().email(ar ? "البريد غير صالح." : "That email is not valid."),
    phone: z
      .string()
      .trim()
      .regex(/^[0-9+\s()-]{8,20}$/, ar ? "رقم الجوال غير مكتمل." : "The mobile number looks incomplete."),
    notes: z.string().trim().max(400, ar ? "الملاحظة أطول من اللازم." : "That note is too long."),
  });
}

export type BookingValues = {
  eventSlug: string;
  tier: TicketTier;
  quantity: number;
  fullName: string;
  email: string;
  phone: string;
  notes: string;
};
