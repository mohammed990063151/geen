import { events } from "@/data/events";
import { zones } from "@/data/zones";
import type { EventItem, Zone } from "@/data/types";

export function listEvents(): readonly EventItem[] {
  return events;
}

export function listZones(): readonly Zone[] {
  return zones;
}

export function getEventBySlug(slug: string): EventItem | undefined {
  return events.find((event) => event.slug === slug);
}

export function getZoneBySlug(slug: string): Zone | undefined {
  return zones.find((zone) => zone.slug === slug);
}

export function eventsForZone(slug: string): EventItem[] {
  return events
    .filter((event) => event.zoneSlug === slug)
    .sort((a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime());
}

export function similarEvents(slug: string, limit = 3): EventItem[] {
  const current = getEventBySlug(slug);
  if (!current) return [];
  const sameZone = events.filter((event) => event.slug !== slug && event.zoneSlug === current.zoneSlug);
  const sameCategory = events.filter(
    (event) => event.slug !== slug && event.category === current.category && event.zoneSlug !== current.zoneSlug,
  );
  return [...sameZone, ...sameCategory].slice(0, limit);
}

export function zoneEventCount(slug: string): number {
  return events.filter((event) => event.zoneSlug === slug).length;
}
