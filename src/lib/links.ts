import { business } from "@/data/business";

export function getWhatsAppUrl(
  message = business.contact.info.whatsappMessage,
): string {
  return `${business.contact.info.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export function getDirectionsUrl(
  address = `${business.contact.info.address}, ${business.contact.info.city}`,
): string {
  const params = new URLSearchParams({ query: address });
  return `https://www.google.com/maps/search/?api=1&${params.toString()}`;
}

export function getPhoneHref(phone = business.contact.info.phone): string {
  return `tel:${phone.replace(/\s/g, "")}`;
}

export function getEmailHref(email = business.contact.info.email): string {
  return `mailto:${email}`;
}
