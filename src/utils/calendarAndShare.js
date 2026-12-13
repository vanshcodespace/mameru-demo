import { invitationData } from '../data/invitationData';

/**
 * Generates and downloads an .ics calendar file compatible with Apple Calendar,
 * Outlook, and Android calendars.
 */
export function downloadICS() {
  const { event, hosts } = invitationData;
  const toICSDate = (iso) =>
    new Date(iso)
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\.\d{3}/, '');

  const dtStart = toICSDate(event.isoStart);
  const dtEnd = toICSDate(event.isoEnd);
  const dtStamp = toICSDate(new Date().toISOString());

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Atelier & Pixels//Gujarati Mameru Invitation//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:mameru-2026-patel-family@atelierandpixels.com`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:મામેરું આમંત્રણ — Mameru Ceremony (${hosts.familyNameEnglish})`,
    `LOCATION:${event.venue.primary}, ${event.venue.address}`,
    `DESCRIPTION:${invitationData.message.mainMessage}\\n\\nHosts: ${hosts.familyName}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Mameru-Ceremony-Invitation.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Opens Google Calendar pre-filled event creation in a new tab.
 */
export function getGoogleCalendarUrl() {
  const { event, hosts } = invitationData;
  const toGCalDate = (iso) =>
    new Date(iso)
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\.\d{3}/, '');

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `મામેરું આમંત્રણ — Mameru Ceremony (${hosts.familyName})`,
    dates: `${toGCalDate(event.isoStart)}/${toGCalDate(event.isoEnd)}`,
    location: `${event.venue.primary}, ${event.venue.address}`,
    details: `${invitationData.message.mainMessage}\n\nનિમંત્રક: ${hosts.familyName}`,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/**
 * Generates a WhatsApp share URL containing the invitation message + live page URL.
 */
export function getWhatsAppShareUrl() {
  const pageUrl = typeof window !== 'undefined' ? window.location.href : '';
  const text = `${invitationData.share.whatsappText}${pageUrl}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
