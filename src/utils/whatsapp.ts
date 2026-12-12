/**
 * Utility functions for generating WhatsApp Click-to-Chat URLs
 */

// Default agency contact number (customizable by the freelancer/agency)
export const AGENCY_WHATSAPP_NUMBER = "919876543210";

/**
 * Clean phone numbers to digits only format required by wa.me
 */
export function sanitizePhoneNumber(phone: string): string {
  return phone.replace(/[^\d]/g, '');
}

/**
 * Builds standard WhatsApp click-to-chat URL with encoded message
 */
export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  const cleanNumber = sanitizePhoneNumber(phoneNumber);
  const encodedMsg = encodeURIComponent(message.trim());
  return `https://wa.me/${cleanNumber}?text=${encodedMsg}`;
}

/**
 * Generates room booking enquiry message
 */
export function getRoomEnquiryUrl(
  phoneNumber: string,
  hostelName: string,
  roomName: string,
  pricePerNight: number,
  currency: string = '₹'
): string {
  const message = `Hello! I am interested in booking the ${roomName} (${currency}${pricePerNight.toLocaleString()}/night) at ${hostelName}. Please share availability and booking details.`;
  return buildWhatsAppUrl(phoneNumber, message);
}

/**
 * Generates general hostel enquiry message
 */
export function getGeneralHostelEnquiryUrl(
  phoneNumber: string,
  hostelName: string,
  location: string
): string {
  const message = `Hello! I am planning a stay at ${hostelName} in ${location}. Could you please share current availability, check-in details, and recommended experiences?`;
  return buildWhatsAppUrl(phoneNumber, message);
}

/**
 * Generates group booking enquiry message
 */
export function getGroupBookingEnquiryUrl(
  phoneNumber: string,
  hostelName: string
): string {
  const message = `Hi ${hostelName}! We are planning a group stay and would love to know about group discounts, dorm takeovers, and meal options.`;
  return buildWhatsAppUrl(phoneNumber, message);
}

/**
 * Generates agency website lead message (from hostel owners wanting a site)
 */
export function getAgencyEnquiryUrl(
  customMessage?: string,
  hostelNameOrTopic?: string
): string {
  let message = `Hi Stayscape Studio! I run a hostel/hospitality property and I'm interested in getting a modern, high-converting website built with direct WhatsApp bookings. Let's discuss!`;
  if (hostelNameOrTopic) {
    message = `Hi Stayscape Studio! I was admiring the ${hostelNameOrTopic} demo website. I run an accommodation business and would love to get a tailored website built for my property.`;
  } else if (customMessage) {
    message = customMessage;
  }
  return buildWhatsAppUrl(AGENCY_WHATSAPP_NUMBER, message);
}

