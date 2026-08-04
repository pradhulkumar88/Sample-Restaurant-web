import { restaurantData } from '../data/restaurantData';

export const createReservationWhatsAppUrl = (formData) => {
  const message = `Hello ${restaurantData.shortName}, I would like to reserve a table.

*Name:* ${formData.fullName}
*Phone:* ${formData.phone}
*Guests:* ${formData.guests} ${formData.guests > 1 ? 'People' : 'Person'}
*Date:* ${formData.date}
*Time:* ${formData.time}
*Seating Preference:* ${formData.seatingPreference}
*Occasion:* ${formData.occasion}
${formData.specialRequests ? `*Special Requests:* ${formData.specialRequests}\n` : ''}
Thank you.`;

  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${restaurantData.whatsappNumber}?text=${encodedMessage}`;
};

export const createEventInquiryWhatsAppUrl = (eventData) => {
  const message = `Hello ${restaurantData.shortName}, I would like to inquire about hosting an event.

*Event Type:* ${eventData.eventType}
*Expected Guests:* ${eventData.guests}
*Preferred Date:* ${eventData.date}
*Budget Range:* ${eventData.budget || 'Standard'}
*Contact Name:* ${eventData.fullName}
*Contact Phone:* ${eventData.phone}
${eventData.requirements ? `*Additional Requirements:* ${eventData.requirements}\n` : ''}
Please contact me with available packages. Thank you.`;

  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${restaurantData.whatsappNumber}?text=${encodedMessage}`;
};

export const createQuickWhatsAppChatUrl = () => {
  const message = `Hello ${restaurantData.shortName}, I have a quick dining query regarding table availability and menu today.`;
  return `https://wa.me/${restaurantData.whatsappNumber}?text=${encodeURIComponent(message)}`;
};
