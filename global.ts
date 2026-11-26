import type messages from "./messages/ar.json";

declare module "use-intl" {
  interface AppConfig {
    Locale: "ar" | "en";
    Messages: typeof messages;
  }
}
