import { loc, pickLocalized } from "@/demo/messages/types";
import type { AppLocale } from "@/i18n/config";

export const DEMO_PRODUCT_NAMES = {
  "prod-001": loc("Mouse Gamer RGB", "RGB Gaming Mouse"),
  "prod-002": loc("Teclado Mecânico", "Mechanical Keyboard"),
  "prod-003": loc('Monitor 27"', '27" Monitor'),
  "prod-004": loc("Headset Wireless", "Wireless Headset"),
  "prod-005": loc("Webcam HD", "HD Webcam"),
  "prod-006": loc("Notebook Pro 15", "Pro 15 Laptop"),
  "prod-007": loc("SSD 1TB NVMe", "1TB NVMe SSD"),
  "prod-008": loc("Hub USB-C 7 portas", "7-Port USB-C Hub"),
  "prod-009": loc("Cadeira Ergonômica", "Ergonomic Chair"),
  "prod-010": loc("Impressora Laser", "Laser Printer"),
  "prod-011": loc("Tablet 10 polegadas", "10-inch Tablet"),
  "prod-012": loc("Roteador Wi-Fi 6", "Wi-Fi 6 Router"),
  "prod-013": loc("Suporte Monitor Articulado", "Articulated Monitor Mount"),
  "prod-014": loc("Papel A4 500 folhas", "A4 Paper 500 Sheets"),
  "prod-015": loc("Caixa de Som Bluetooth", "Bluetooth Speaker"),
  "prod-016": loc("Mousepad Extended", "Extended Mouse Pad"),
  "prod-017": loc("Switch 24 portas Gigabit", "24-Port Gigabit Switch"),
  "prod-018": loc("Organizador de Cabos", "Cable Organizer"),
  "prod-019": loc("Luminária LED Mesa", "LED Desk Lamp"),
  "prod-020": loc("Smartwatch Fitness", "Fitness Smartwatch"),
  "ts-prod-001": loc("Notebook Ultrabook 14", "Ultrabook 14 Laptop"),
  "ts-prod-002": loc("Servidor Rack 2U", "2U Rack Server"),
  "ts-prod-003": loc("Firewall Empresarial", "Enterprise Firewall"),
  "ts-prod-004": loc("Access Point Wi-Fi 6E", "Wi-Fi 6E Access Point"),
  "gw-prod-001": loc("Caixa Papelão Reforçada P", "Reinforced Cardboard Box M"),
  "gw-prod-002": loc("Envelope Bolha 25x35", "Bubble Mailer 25x35"),
  "gw-prod-003": loc("Palete Plástico Industrial", "Industrial Plastic Pallet"),
  "gw-prod-004": loc("Filme Stretch 50cm", "50cm Stretch Film"),
  "gw-prod-005": loc("Luva Nitrílica CX100", "Nitrile Gloves Box 100"),
} as const;

export function getDemoProductName(productId: string, locale: AppLocale): string {
  const entry = DEMO_PRODUCT_NAMES[productId as keyof typeof DEMO_PRODUCT_NAMES];
  return entry ? pickLocalized(entry, locale) : productId;
}
