import { CONTACT } from "../config/contact";

const GENERAL_WHATSAPP_MESSAGE =
  "Hola, te escribo desde la página web de RomaCORT. Quisiera recibir más información.";

export function getWhatsAppUrl(message = GENERAL_WHATSAPP_MESSAGE) {
  return `https://wa.me/${CONTACT.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export function getWhatsAppProductUrl(productName: string) {
  return getWhatsAppUrl(
    `Hola, te escribo desde la página web de RomaCORT. Quisiera recibir más información sobre ${productName}.`,
  );
}
