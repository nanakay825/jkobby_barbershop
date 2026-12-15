// content/booking.ts
export type BookingEvent = {
  id: string;
  label: string;
  calLink: string; // cal.com username/event-slug
};

export const bookingEvents: BookingEvent[] = [
  { id: "adults", label: "Adults - Cut & Groom", calLink: "jkobbybarbershop.book/adults-cut-groom" },
  { id: "young", label: "Young People - Cut & Line-up", calLink: "jkobbybarbershop.book/young-people-cut-line-up" },
  { id: "kids", label: "Children - Kids Cut", calLink: "jkobbybarbershop.book/children-kids-cut" },
];