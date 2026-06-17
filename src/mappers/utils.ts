/** Strip all non-digit characters from a phone number. */
export function stripDigits(phone: string): string {
  return phone.replace(/\D/g, '')
}

/** Build a WhatsApp click-to-chat URL. */
export function whatsappUrl(phone: string): string {
  return `https://wa.me/${stripDigits(phone)}`
}
